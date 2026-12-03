import { Router } from "express";

export const googleIntegrationRouter = Router();

// These routes must be protected by the platform's doctor-authentication middleware
// before OAuth handlers are implemented. OAuth state must be validated on callback.
googleIntegrationRouter.get("/connect", (_req, res) => {
  res.status(501).json({ success: false, message: "Google OAuth integration is not configured yet." });
});

googleIntegrationRouter.get("/callback", (_req, res) => {
  res.status(501).json({ success: false, message: "Google OAuth callback is not implemented yet." });
});

googleIntegrationRouter.get("/status", (_req, res) => {
  res.status(501).json({ success: false, message: "Doctor authentication and Google account status are not implemented yet." });
});
