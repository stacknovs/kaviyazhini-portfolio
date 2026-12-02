
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    base: process.env.GITHUB_PAGES === 'true' ? '/kaviyazhini-portfolio/' : '/',
    plugins: [react(), tailwindcss()],

    server: {
        open: true,
    },

    build: {
        target: 'es2020',
        rollupOptions: {
            output: {
                manualChunks: {
                    motion: ['framer-motion'],
                    react: ['react', 'react-dom'],
                },
            },
        },
    },
});
