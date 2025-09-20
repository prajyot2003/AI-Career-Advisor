import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
      // Existing proxy configuration is commented out
      // proxy: {
      //   '/api': 'http://localhost:5001', // or whatever port your backend runs on
      // }
      proxy: {
        '/api': 'http://localhost:5001', // Proxy API requests to local backend (Firebase Functions emulator)
      },
  },
  resolve: {
    alias: {
      // optional : Resolve @ to src folder if preferred
      '@': '/src'
    }
  }
});
