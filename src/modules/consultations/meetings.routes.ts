import { Router } from "express";

export const consultationMeetingsRouter = Router();

// Meeting operations will use the authenticated doctor's own Google OAuth credentials.
// Never accept a doctorId from the request body to select another doctor's Google account.
consultationMeetingsRouter.post("/:consultationId/meeting", (_req, res) => {
  res.status(501).json({ success: false, message: "Consultation meeting creation is not implemented yet." });
});
