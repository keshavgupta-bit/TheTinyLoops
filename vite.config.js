import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    define: {
      __GITHUB_API_BASE__: JSON.stringify(env.VITE_GITHUB_API_BASE || 'https://api.github.com')
    }
  };
});
