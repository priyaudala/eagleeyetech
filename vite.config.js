import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react'; // For React; adjust for other templates
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});