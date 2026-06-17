import express from "express";
import path from "path";
import { fileURLToPath } from "node:url";
import env from "./config/env.js";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
app.get("/", (req, res) => {
    res.send("Hello World!");
});
app.listen(env.port, env.host, (err) => {
    if (err) {
        console.log(err);
        process.exit(1); // En cas d'erreur, on arrête le serveur
    }
    console.log(`Our application running at: http://${env.host}:${env.port}`);
});
//# sourceMappingURL=index.js.map