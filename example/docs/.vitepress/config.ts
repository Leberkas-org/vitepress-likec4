import { defineConfig } from 'vitepress'
import { withLikeC4 } from '@leberkas-org/vitepress-likec4'

export default withLikeC4(
  { likec4: { source: './likec4' } },
  defineConfig({
    title: 'LikeC4 Example',
    description: 'Example site using @leberkas-org/vitepress-likec4',
  })
)
