import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from the apex of a custom domain (see public/CNAME), so base stays '/'.
export default defineConfig({
  plugins: [react()],
  build: { chunkSizeWarningLimit: 900 },
});
