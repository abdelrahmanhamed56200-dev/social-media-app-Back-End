import type { NextFunction, Request, Response } from "express";
export declare function withCache(ttl?: number): (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=withCache.d.ts.map