import type { Request, Response, NextFunction } from "express";
import { randomBytes } from "node:crypto";
import { GoogleOAuthService } from "./google.service.js";
export class GoogleController {
  constructor(private readonly service = new GoogleOAuthService()) {}
  connect = (_req: Request, res: Response, next: NextFunction) => {
    try {
      // TODO: persist one-time state bound to the authenticated doctor before redirecting.
      const state = randomBytes(32).toString("hex");
      return res.redirect(this.service.getAuthorizationUrl(state));
    } catch (error) { next(error); }
  };
}
