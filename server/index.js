// Production server: serves the built site (dist/) + API handlers.
// Compatible with Hostinger's LiteSpeed Node.js loader.

import loadEnv from "./loadEnv.js";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Load environment variables before loading API modules.
loadEnv();

const root = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    ".."
);

const dist = path.join(root, "dist");
const PORT = Number(process.env.PORT) || 3000;

const TYPES = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".ico": "image/x-icon",
    ".mp3": "audio/mpeg",
    ".wav": "audio/wav",
    ".mp4": "video/mp4",
    ".webm": "video/webm",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".txt": "text/plain",
};

async function startServer() {
    // Load API modules asynchronously without top-level await.
    const { default: ordersHandler } = await import(
        "../api/orders.js"
    );

    const { default: loginHandler } = await import(
        "../api/admin-login.js"
    );

    const { getAdminConfig } = await import(
        "../api/_lib/auth.js"
    );

    const API = {
        orders: ordersHandler,
        "admin-login": loginHandler,
    };

    // Verify that the production build exists.
    if (!fs.existsSync(path.join(dist, "index.html"))) {
        throw new Error(
            "Production build not found. Run npm run build first."
        );
    }

    // Serve static files.
    const serveFile = (req, res, file) => {
        const stat = fs.statSync(file);
        const ext = path.extname(file).toLowerCase();

        const headers = {
            "Content-Type":
                TYPES[ext] || "application/octet-stream",

            "Cache-Control": file.includes(
                `${path.sep}assets${path.sep}`
            )
                ? "public, max-age=31536000, immutable"
                : "no-cache",

            "Accept-Ranges": "bytes",
        };

        const streamFile = (options = {}) => {
            const stream = fs.createReadStream(file, options);

            stream.on("error", (error) => {
                console.error("File stream error:", error);
                res.destroy();
            });

            stream.pipe(res);
        };

        // Range support for audio and video seeking.
        const range = req.headers.range;

        if (range && req.method === "GET") {
            const match = /^bytes=(\d*)-(\d*)$/.exec(range);

            const invalidRange = () => {
                res.writeHead(416, {
                    ...headers,
                    "Content-Range": `bytes */${stat.size}`,
                });

                return res.end();
            };

            if (!match || (!match[1] && !match[2])) {
                return invalidRange();
            }

            let start;
            let end;

            if (!match[1]) {
                // Suffix range, e.g. bytes=-500
                const length = Number(match[2]);

                if (!Number.isSafeInteger(length) || length <= 0) {
                    return invalidRange();
                }

                start = Math.max(0, stat.size - length);
                end = stat.size - 1;
            } else {
                start = Number(match[1]);

                end = match[2]
                    ? Math.min(Number(match[2]), stat.size - 1)
                    : stat.size - 1;
            }

            if (
                !Number.isSafeInteger(start) ||
                !Number.isSafeInteger(end) ||
                start < 0 ||
                start >= stat.size ||
                end < start
            ) {
                return invalidRange();
            }

            res.writeHead(206, {
                ...headers,
                "Content-Range":
                    `bytes ${start}-${end}/${stat.size}`,
                "Content-Length": end - start + 1,
            });

            return streamFile({ start, end });
        }

        res.writeHead(200, {
            ...headers,
            "Content-Length": stat.size,
        });

        if (req.method === "HEAD") {
            return res.end();
        }

        return streamFile();
    };

    // Create HTTP server.
    const server = http.createServer(async (req, res) => {
        try {
            const url = new URL(req.url, "http://localhost");
            const pathname = decodeURIComponent(url.pathname);

            // Handle API requests.
            const match = pathname.match(
                /^\/api\/([a-z0-9-]+)\/?$/i
            );

            if (match) {
                const apiName = match[1];

                if (!Object.hasOwn(API, apiName)) {
                    res.statusCode = 404;
                    return res.end("Not found");
                }

                return await API[apiName](req, res);
            }

            if (pathname.startsWith("/api/")) {
                res.statusCode = 404;
                return res.end("Not found");
            }

            // Resolve requested static file securely.
            const file = path.resolve(dist, "." + pathname);
            const relative = path.relative(dist, file);

            // Prevent path traversal.
            if (
                relative === ".." ||
                relative.startsWith(`..${path.sep}`) ||
                path.isAbsolute(relative)
            ) {
                res.statusCode = 403;
                return res.end("Forbidden");
            }

            // Serve existing static files.
            if (
                fs.existsSync(file) &&
                fs.statSync(file).isFile()
            ) {
                return serveFile(req, res, file);
            }

            // React Router SPA fallback.
            // Supports /ai-voice, /superadmin, etc.
            return serveFile(
                req,
                res,
                path.join(dist, "index.html")
            );

        } catch (error) {
            console.error("Request error:", error);

            if (res.headersSent) {
                return res.destroy();
            }

            res.statusCode = 500;
            res.end("Server error");
        }
    });

    // Handle server startup errors.
    server.on("error", (error) => {
        console.error("HTTP server error:", error);
        process.exit(1);
    });

    // Start the HTTP server.
    server.listen(PORT, () => {
        console.log(
            `Fexa Agent running on port ${PORT}`
        );

        if (!getAdminConfig()) {
            console.warn(
                "WARNING: ADMIN_USERNAME / ADMIN_PASSWORD " +
                "not set. Superadmin login will not work."
            );
        }
    });
}

// Start the application without top-level await.
startServer().catch((error) => {
    console.error("Failed to start Fexa Agent:", error);
    process.exit(1);
});