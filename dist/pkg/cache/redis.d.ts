import type { ICacheProvider } from "./cache.interface.js";
interface IRedisConfig {
    host: string;
    port: number;
    password: string;
}
export declare class RedisCacheProvider implements ICacheProvider {
    private client;
    constructor(config: IRedisConfig);
    set(key: string, value: string, ttl: number): Promise<"OK">;
    get(key: string): Promise<string | null>;
    del(key: string): Promise<number>;
    ttl(key: string): Promise<number>;
    sAdd(key: string, value: string): Promise<number>;
    sRem(key: string, value: string): Promise<number>;
    sMembers(key: string): Promise<string[]>;
    sIsMember(key: string, value: string): Promise<number>;
}
export {};
//# sourceMappingURL=redis.d.ts.map