import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Membuat .htaccess otomatis agar refresh di /produk/1 tidak 404 di hosting Apache.
function htaccess(base) {
  return {
    name: 'htaccess-spa',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: '.htaccess',
        source: [
          '<IfModule mod_rewrite.c>',
          'RewriteEngine On',
          `RewriteBase ${base}`,
          'RewriteRule ^index\\.html$ - [L]',
          'RewriteCond %{REQUEST_FILENAME} !-f',
          'RewriteCond %{REQUEST_FILENAME} !-d',
          `RewriteRule . ${base}index.html [L]`,
          '</IfModule>',
          '',
        ].join('\n'),
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const base = env.VITE_BASE || '/'
  return { base, plugins: [react(), htaccess(base)] }
})