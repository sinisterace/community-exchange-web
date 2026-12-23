import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { readFileSync } from 'node:fs'

// Keep the licenses with the artifact when someone passes along just the HTML.
const packages = ['react', 'react-dom', 'scheduler', '@fontsource-variable/albert-sans']
const notices = packages
  .map((pkg) => pkg + '\n' + readFileSync('./node_modules/' + pkg + '/LICENSE', 'utf8'))
  .join('\n\n')
export default defineConfig(({ mode, isSsrBuild }) => {
  if (mode === 'site')
    return {
      base: new URL(process.env.SITE_URL || 'http://localhost:4173/').pathname,
      plugins: [
        react(),
        {
          name: 'licenses',
          generateBundle() {
            if (!isSsrBuild) this.emitFile({ type: 'asset', fileName: 'licenses.txt', source: notices })
          },
        },
      ],
      build: {
        outDir: isSsrBuild ? '.render' : 'site',
        assetsInlineLimit: 0,
        target: 'es2022',
        rollupOptions: {
          output: {
            assetFileNames: (asset) =>
              asset.names.some((name) => name.endsWith('.css'))
                ? 'assets/[name]-[hash][extname]'
                : 'assets/[name][extname]',
            entryFileNames: isSsrBuild ? 'generate.js' : 'assets/app-[hash].js',
          },
        },
      },
    }
  return {
    base: './',
    plugins: [
      react(),
      viteSingleFile(),
      {
        name: 'dependency-notices',
        apply: 'build',
        transformIndexHtml: {
          order: 'pre',
          handler(html) {
            const icon = readFileSync('src/brands/ashby-icon.png').toString('base64')
            return html
              .replace('/src/brands/ashby-icon.png', 'data:image/png;base64,' + icon)
              .replace('</body>', '<!--\n' + notices.replaceAll('--', '—') + '\n-->\n</body>')
          },
        },
      },
    ],
    build: { target: 'es2022' },
  }
})
