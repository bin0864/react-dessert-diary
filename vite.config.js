import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'

export default defineConfig({
  plugins: [
    react(),

    // 링크 공유 미리보기 이미지 복사
    {
      name: 'copy-og-image',
      apply: 'build',

      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'og-image-receipt.png',
          source: readFileSync(
            new URL(
              './src/assets/og-image-receipt.png',
              import.meta.url
            )
          )
        })
      }
    }
  ]
})