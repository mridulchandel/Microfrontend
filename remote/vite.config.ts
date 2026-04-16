import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

const isDev = process.env.NODE_ENV === "development";

export default defineConfig({
    plugins: [
        react(),
        federation({
            name: "remote_app",
            filename: "remoteEntry.js",

            exposes: {
                "./App": "./src/App",
            },

            remotes: {
                host: {
                    type: "module",
                    name: "host",
                    entry: `http://localhost:5000/${isDev ? "" : "assets/"}remoteEntry.js`,
                },
            },

            shared: {
                react: { singleton: true },
                "react-dom": { singleton: true },
            },
        }),
    ],
    server: { port: 5001, cors: true },
    build: { target: "esnext" },
});
