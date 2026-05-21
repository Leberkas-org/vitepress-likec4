import { execFileSync } from 'node:child_process'
import { resolve, dirname } from 'node:path'
import { createRequire } from 'node:module'
import type { UserConfig } from 'vitepress'

export interface LikeC4Options {
  /** Path to directory containing .likec4 / .c4 source files (relative to docs root) */
  source: string
  /** Default height for likec4-view elements (default: '450px') */
  height?: string
}

function likec4CodegenPlugin(source: string) {
  let root = ''

  return {
    name: 'vitepress-likec4',
    configResolved(config: { root: string }) {
      root = config.root
    },
    buildStart() {
      const sourceDir = resolve(root, source)
      const outFile = resolve(root, 'public', 'likec4-views.js')
      const require = createRequire(resolve(root, 'package.json'))
      const likec4Bin = resolve(dirname(require.resolve('likec4/package.json')), 'bin', 'likec4.mjs')

      execFileSync(process.execPath, [
        likec4Bin, 'codegen', 'webcomponent',
        '-o', outFile,
        sourceDir,
      ], { stdio: 'inherit' })
    },
  }
}

function likec4Css(height: string): string {
  return `
likec4-view {
  display: block;
  width: 100%;
  height: ${height};
  margin: 1.5rem 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  overflow: hidden;
}`
}

/**
 * Wraps a VitePress config with LikeC4 integration.
 *
 * - Registers `<likec4-view>` as a Vue custom element
 * - Injects the generated webcomponent script
 * - Adds default CSS for the viewer
 * - Runs `likec4 codegen webcomponent` on build start
 */
export function withLikeC4(
  options: { likec4: LikeC4Options },
  config: UserConfig,
): UserConfig {
  const { source, height = '450px' } = options.likec4
  const base = config.base ?? '/'
  const scriptSrc = `${base}likec4-views.js`.replace(/\/\//g, '/')

  const existingIsCustomElement = config.vue?.template?.compilerOptions?.isCustomElement

  return {
    ...config,

    vue: {
      ...config.vue,
      template: {
        ...config.vue?.template,
        compilerOptions: {
          ...config.vue?.template?.compilerOptions,
          isCustomElement: (tag: string) => {
            if (tag === 'likec4-view') return true
            if (typeof existingIsCustomElement === 'function') {
              return existingIsCustomElement(tag)
            }
            return false
          },
        },
      },
    },

    head: [
      ...(config.head ?? []),
      ['script', { src: scriptSrc, defer: 'true' }],
      ['style', {}, likec4Css(height)],
    ],

    vite: {
      ...config.vite,
      plugins: [
        ...(Array.isArray(config.vite?.plugins) ? config.vite!.plugins : []),
        likec4CodegenPlugin(source),
      ] as any,
    },
  }
}
