import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

const frontendRoot = path.dirname(fileURLToPath(import.meta.url));
const repositoryRoot = path.resolve(frontendRoot, "..");

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, repositoryRoot, "");

  return {
    root: frontendRoot,
    base: mode === "production" ? "/vite/" : "/",
    publicDir: path.join(repositoryRoot, "public"),
    plugins: [react()],
    resolve: {
      alias: [
        { find: "next/link", replacement: path.join(frontendRoot, "src/compat/next-link.tsx") },
        { find: "next/image", replacement: path.join(frontendRoot, "src/compat/next-image.tsx") },
        {
          find: "next/navigation",
          replacement: path.join(frontendRoot, "src/compat/next-navigation.ts"),
        },
        {
          find: "next-auth/react",
          replacement: path.join(frontendRoot, "src/compat/next-auth-react.tsx"),
        },
        { find: "@", replacement: path.join(frontendRoot, "src") },
      ],
    },
    define: {
      "process.env.NEXT_PUBLIC_API_URL": JSON.stringify(
        env.VITE_API_URL || env.NEXT_PUBLIC_API_URL || "",
      ),
      "process.env.NEXT_PUBLIC_API_KEY": JSON.stringify(
        env.VITE_FIREBASE_API_KEY || env.NEXT_PUBLIC_API_KEY || "",
      ),
      "process.env.NEXT_PUBLIC_AUTH_DOMAIN": JSON.stringify(
        env.VITE_FIREBASE_AUTH_DOMAIN || env.NEXT_PUBLIC_AUTH_DOMAIN || "",
      ),
      "process.env.NEXT_PUBLIC_PROJECT_ID": JSON.stringify(
        env.VITE_FIREBASE_PROJECT_ID || env.NEXT_PUBLIC_PROJECT_ID || "",
      ),
      "process.env.NEXT_PUBLIC_STORAGE_BUCKET": JSON.stringify(
        env.VITE_FIREBASE_STORAGE_BUCKET || env.NEXT_PUBLIC_STORAGE_BUCKET || "",
      ),
      "process.env.NEXT_PUBLIC_APP_ID": JSON.stringify(
        env.VITE_FIREBASE_APP_ID || env.NEXT_PUBLIC_APP_ID || "",
      ),
    },
    server: {
      port: 5173,
      fs: {
        allow: [repositoryRoot],
      },
      proxy: {
        "/api": {
          target: env.VITE_API_PROXY_TARGET || "http://127.0.0.1:3001",
          changeOrigin: true,
        },
      },
    },
    build: {
      outDir: path.join(repositoryRoot, "public", "vite"),
      emptyOutDir: true,
      copyPublicDir: false,
    },
  };
});
