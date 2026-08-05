import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
    plugins: [react()],
    // Absolute paths so JS/CSS still resolve correctly from prerendered pages
    // that live in nested folders (e.g. /elderly-companionship/index.html).
    base: '/'
});
