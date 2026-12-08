import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

// GitHub Pages serves a project site from /<repo-name>/.
// Override with BASE_PATH if the repo is renamed (for example BASE_PATH=/jada-coffee-preview/).
const repoBase = process.env.BASE_PATH ?? '/jada-project/'

export default defineConfig(({ command, isPreview }) => ({
  // Dev server runs at /, production build and `vite preview` use the Pages subpath.
  base: command === 'serve' && !isPreview ? '/' : repoBase,
  plugins: [svelte()],
  // Emit images as files so they resolve under the Pages subpath and are easy to swap.
  build: { assetsInlineLimit: 0 },
}))
