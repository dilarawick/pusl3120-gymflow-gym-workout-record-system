import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

function getCommentOnlyTestFiles(dir, baseDir = dir, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      getCommentOnlyTestFiles(full, baseDir, results);
    } else if (/\.(test|spec)\.(js|jsx)$/.test(entry.name)) {
      const stripped = fs
        .readFileSync(full, 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\/\/.*$/gm, '')
        .trim();
      if (stripped.length === 0) {
        results.push(path.relative(baseDir, full).replace(/\\/g, '/'));
      }
    }
  }
  return results;
}

const commentOnlyTests = getCommentOnlyTestFiles(
  path.resolve(process.cwd(), 'tests'),
  process.cwd()
);

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      },
      '/socket.io': {
        target: 'http://localhost:5000',
        ws: true
      }
    }
  },
  test: {
    globals: true,
    environment: 'jsdom',
    passWithNoTests: true,
    setupFiles: './tests/setupTests.js',
    include: ['tests/**/*.{test,spec}.{js,jsx}'],
    exclude: ['node_modules', 'dist', ...commentOnlyTests]
  }
});
