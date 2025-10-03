import { defineConfig } from 'vite'

import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
    build: {
        minify: false,
        lib: {
            name: 'Tab Screamer',
            entry: {
                background: resolve(__dirname, 'src/background.ts'),
                content: resolve(__dirname, 'src/content.ts'),
                popup: resolve(__dirname, 'src/popup.ts')
            },
            formats: ['cjs'],
            fileName: (format, entryName) => `${entryName}.js`
        }
    }
})
