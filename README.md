# @leberkas-org/vitepress-likec4

VitePress plugin for [LikeC4](https://likec4.dev) architecture diagrams.

## Install

```bash
npm i -D @leberkas-org/vitepress-likec4 likec4
```

## Setup

In `.vitepress/config.ts`:

```ts
import { defineConfig } from 'vitepress'
import { withLikeC4 } from '@leberkas-org/vitepress-likec4'

export default withLikeC4({ likec4: { source: './likec4' } }, defineConfig({
  title: 'My Docs',
  // ...
}))
```

## Usage

Place `.likec4` or `.c4` files in the source directory, then embed views in any markdown page:

```md
<likec4-view view-id="myView"></likec4-view>
```

The plugin handles everything:
- Runs `likec4 codegen webcomponent` automatically on dev/build start
- Registers `<likec4-view>` as a Vue custom element
- Injects the script tag and default CSS

## Options

| Option | Default | Description |
|--------|---------|-------------|
| `source` | *(required)* | Path to `.likec4` source directory (relative to docs root) |
| `height` | `'450px'` | Default height for `likec4-view` elements |

## License

MIT
