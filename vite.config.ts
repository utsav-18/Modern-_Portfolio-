import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig(({ mode, isSsrBuild }) => {
  const env = loadEnv(mode, __dirname, '');
  const emailJsEnv = (keys: string[]) => JSON.stringify(keys.map((key) => env[key]).find(Boolean) ?? '');

  return {
    publicDir: isSsrBuild ? false : 'public',
    define: {
      'import.meta.env.VITE_EMAILJS_PUBLIC_KEY': emailJsEnv(['VITE_EMAILJS_PUBLIC_KEY', 'PUBLIC_KEY', 'Public_Key']),
      'import.meta.env.VITE_EMAILJS_SERVICE_ID': emailJsEnv(['VITE_EMAILJS_SERVICE_ID', 'SERVICE_ID', 'Service_ID']),
      'import.meta.env.VITE_EMAILJS_TEMPLATE_ID': emailJsEnv(['VITE_EMAILJS_TEMPLATE_ID', 'TEMPLATE_ID', 'Template_ID']),
    },
    plugins: [react()],
    resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  };
});
