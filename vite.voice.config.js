import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { fileURLToPath } from "node:url";

export default defineConfig({
    root: fileURLToPath(
        new URL("./voice-only", import.meta.url)
    ),

    plugins: [react()],

    base: "/",

    publicDir: fileURLToPath(
        new URL("./public", import.meta.url)
    ),

    build: {
        outDir: fileURLToPath(
            new URL("./dist-voice", import.meta.url)
        ),
        emptyOutDir: true
    }
});