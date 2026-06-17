import { fileURLToPath } from "node:url";
import path from "node:path";
import "dotenv/config";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const env = {
    appName: "Telemedecine",
    port: process.env.PORT ? +process.env.PORT : 3000,
    host: process.env.HOST || "0.0.0.0",
    nodeEnv: process.env.NODE_ENV || "development",
};
export default env;
//# sourceMappingURL=env.js.map