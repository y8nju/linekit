import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const fromHere = (path: string) => fileURLToPath(new URL(path, import.meta.url));

// Guide site for GitHub Pages (project page: https://y8nju.github.io/linekit/).
// The guide imports the library by its published package name; aliases point
// those specifiers at the in-repo sources so docs always match the code.
export default defineConfig({
  root: fromHere('.'),
  base: '/linekit/',
  publicDir: fromHere('./public'),
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^linekit\/styles\.css$/, replacement: fromHere('../src/styles/index.css') },
      { find: /^linekit\/tokens\.css$/, replacement: fromHere('../src/styles/tokens.css') },
      { find: /^linekit\/base\.css$/, replacement: fromHere('../src/styles/base.css') },
      { find: /^linekit\/components\.css$/, replacement: fromHere('../src/styles/components.css') },
      { find: /^linekit\/tokens$/, replacement: fromHere('../src/tokens.ts') },
      { find: /^linekit$/, replacement: fromHere('../src/index.ts') },
    ],
  },
  build: {
    outDir: fromHere('../docs-dist'),
    emptyOutDir: true,
  },
});
