import { createClient } from "redis";
import config from "./config.js";

const redisClient = createClient({ url: config.redisUrl });

console.log(config.redisUrl);
redisClient.on("connect", () => console.log("✅ Redis connected."));
redisClient.on("error", (err) => console.error("❌ Redis error:", err));

await redisClient.connect();

export default redisClient;
