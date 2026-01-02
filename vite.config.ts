
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // IMPORTANTE: Defina o caminho base para o nome do seu repositório no GitHub.
  // Se o seu repositório se chama 'cakeflow-pro', use '/cakeflow-pro/'
  base: '/cakeflow-pro/', 
});
