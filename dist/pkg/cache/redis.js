import { Redis } from "ioredis";
export class RedisCacheProvider {
    client;
    constructor(config) {
        this.client = new Redis({
            host: config.host,
            port: config.port,
            password: config.password,
            lazyConnect: true,
            maxLoadingRetryTime: 3,
        });
        this.client.on("error", (err) => {
            console.error("[RedisCacheProvider] RedisCacheProvider Error:", err.message);
        });
        this.client.connect().catch((err) => console.error("Redis connection error:", err.message));
    }
    async set(key, value, ttl) {
        return this.client.set(key, value, "EX", ttl);
    }
    async get(key) {
        return this.client.get(key);
    }
    async del(key) {
        return this.client.del(key);
    }
    async ttl(key) {
        return this.client.ttl(key);
    }
    sAdd(key, value) {
        return this.client.sadd(key, value);
    }
    sRem(key, value) {
        return this.client.srem(key, value);
    }
    sMembers(key) {
        return this.client.smembers(key);
    }
    sIsMember(key, value) {
        return this.client.sismember(key, value);
    }
}
//# sourceMappingURL=redis.js.map