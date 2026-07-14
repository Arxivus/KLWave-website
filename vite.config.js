import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import tsconfigPaths from "vite-tsconfig-paths";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

// https://vite.dev/config/
export default defineConfig({
    resolve: {
        tsconfigPaths: true,
        alias: {
            "@context": path.resolve(rootDir, "src/context"),
        },
    },
    server: {
        proxy: {
            "/calculatedCost": {
                target: "http://localhost:3001",
                changeOrigin: true,
            },
            "/api": {
                target: "http://localhost:3001",
                changeOrigin: true,
            },
            "/profile": {
                target: "http://localhost:3001",
                changeOrigin: true,
            },
            "/applications": {
                target: "http://localhost:3001",
                changeOrigin: true,
            },
            "/sendContacts": {
                target: "http://localhost:3001",
                changeOrigin: true,
            },
        },
    },
    plugins: [
        react(),
        tsconfigPaths(),
        svgr({
            include: "**/*.svg",
            exclude: "",
            svgrOptions: {
                exportType: "named",
                ref: true,
                svgo: false,
                titleProp: true,
            },
        }),
    ],
});
