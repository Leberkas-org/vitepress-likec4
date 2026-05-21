# @leberkas-org/vitepress-likec4

[![npm version](https://img.shields.io/npm/v/@leberkas-org/vitepress-likec4)](https://www.npmjs.com/package/@leberkas-org/vitepress-likec4)
[![license](https://img.shields.io/npm/l/@leberkas-org/vitepress-likec4)](./LICENSE)

A [VitePress](https://vitepress.dev) plugin that integrates [LikeC4](https://likec4.dev) architecture diagrams directly into your documentation. Write your architecture model in `.likec4` files and embed interactive views in any markdown page.

![Screenshot of a LikeC4 diagram embedded in VitePress](./docs/screenshot.png)

## Install

```bash
npm i -D @leberkas-org/vitepress-likec4 likec4
```

## Setup

In `.vitepress/config.ts`:

```ts
import { defineConfig } from 'vitepress'
import { withLikeC4 } from '@leberkas-org/vitepress-likec4'

export default withLikeC4(
  { likec4: { source: './likec4' } },
  defineConfig({
    title: 'My Docs',
    // ...
  })
)
```

## Usage

Place `.likec4` or `.c4` files in the source directory, then embed views in any markdown page:

```md
<likec4-view view-id="myView"></likec4-view>
```

## What it does

- Runs `likec4 codegen webcomponent` automatically on dev/build start
- Registers `<likec4-view>` as a Vue custom element
- Injects the generated script tag and default CSS
- Preserves any existing VitePress/Vue config (custom elements, head tags, Vite plugins)

## Options

| Option | Default | Description |
|--------|---------|-------------|
| `source` | *(required)* | Path to `.likec4` source directory (relative to docs root) |
| `height` | `'450px'` | Default height for `<likec4-view>` elements |

## Example

See the [`example/`](./example) directory for a complete working setup. To run it:

```bash
cd example
npm install
npm run dev
```

## Requirements

- [VitePress](https://vitepress.dev) >= 1.0.0
- [LikeC4](https://likec4.dev) >= 1.33.0

## License

[MIT](./LICENSE)
