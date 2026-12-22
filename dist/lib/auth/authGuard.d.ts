import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
export declare function authGuard(req: Request, res: Response, next: NextFunction): void;
export declare const graphQLAuthGuard: (context: any) => jwt.JwtPayload;
//# sourceMappingURL=authGuard.d.ts.map