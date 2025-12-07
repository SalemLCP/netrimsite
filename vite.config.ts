import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Optimisation du build
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true, // Retire les console.log en production
        drop_debugger: true,
        pure_funcs: ["console.log", "console.info"],
      },
    },
    // Code splitting pour améliorer le chargement
    rollupOptions: {
      output: {
        manualChunks: {
          // Sépare les vendor libraries
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          framer: ["framer-motion"],
          "ui-vendor": [
            "@radix-ui/react-dialog",
            "@radix-ui/react-dropdown-menu",
            "@radix-ui/react-slot",
          ],
        },
      },
    },
    // Optimisation du chunking
    chunkSizeWarningLimit: 1000,
    cssCodeSplit: true,
    reportCompressedSize: false, // Faster builds
  },
  // Optimisation du serveur de développement
  server: {
    hmr: {
      overlay: true,
    },
  },
  // Optimisation des dépendances
  optimizeDeps: {
    include: ["react", "react-dom", "react-router-dom", "framer-motion"],
    esbuildOptions: {
      target: "esnext",
    },
  },
});
