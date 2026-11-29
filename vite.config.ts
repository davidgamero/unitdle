import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({ plugins: [react()], base: './', define: { 'import.meta.env.VITE_PWA_RELEASE': JSON.stringify(Date.now().toString(36)) } });
