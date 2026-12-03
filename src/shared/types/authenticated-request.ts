import type { Request } from "express";

export interface AuthenticatedUser {
  id: string;
  role: "ADMIN" | "DOCTOR" | "PATIENT";
}

export interface AuthenticatedRequest extends Request {
  user?: AuthenticatedUser;
}
