import { defineConfig } from "vite";
import { resolve } from "path";

// https://vitejs.dev/config/
export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, "index.html"),
                about: resolve(__dirname, "about.html"),
                product: resolve(__dirname, "product.html"),
                addToCart: resolve(__dirname, "addToCart.html")
            },
            output: {
                // Ensure image assets are copied properly into the build directory
                assetFileNames: 'assets/[name]-[hash][extname]',
            }
        },
    },
});