import Redis from "ioredis";

const url = process.env.UPSTASH_REDIS_URL;

if (!url) {
  throw new Error(
    "UPSTASH_REDIS_URL is missing. Load .env before importing backend/lib/redis.js.",
  );
}

export const redis = new Redis(url, {
  family: 4, // Force IPv4 (évite souvent ENETUNREACH en IPv6 sous Linux/Node)
  maxRetriesPerRequest: 2,
});

redis.on("connect", () => {
  console.log("Redis TCP connected");
});

redis.on("ready", () => {
  console.log("Redis READY (Upstash)");
});

redis.on("error", (err) => {
  console.error("Redis ERROR:", err.code || err.message);
});
