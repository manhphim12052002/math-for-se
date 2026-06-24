import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkFrontmatter from 'remark-frontmatter';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';
export default defineConfig({
    plugins: [
        // MDX MUST come before react plugin
        mdx({
            jsxImportSource: 'react',
            providerImportSource: '@mdx-js/react',
            remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter, remarkGfm, remarkMath],
            rehypePlugins: [rehypeKatex],
        }),
        react(),
    ],
    resolve: {
        alias: { '@': '/src' },
    },
});
