import fs from 'node:fs';
import path from 'node:path';

function getCommentOnlyTestPatterns(dir, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      getCommentOnlyTestPatterns(full, results);
    } else if (/\.test\.js$/.test(entry.name)) {
      const stripped = fs
        .readFileSync(full, 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\/\/.*$/gm, '')
        .trim();
      if (stripped.length === 0) {
        const rel = path.relative(process.cwd(), full).replace(/\\/g, '/');
        results.push(`<rootDir>/${rel}`);
      }
    }
  }
  return results;
}

export default {
  testEnvironment: 'node',
  transform: {},
  testMatch: ['**/tests/**/*.test.js'],
  testPathIgnorePatterns: [
    '/node_modules/',
    ...getCommentOnlyTestPatterns(path.resolve(process.cwd(), 'tests'))
  ],
  collectCoverageFrom: ['src/**/*.js', '!src/server.js']
};
