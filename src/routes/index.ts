import { Router } from "express";
import { healthRouter } from "../modules/health/health.routes.js";
import { googleIntegrationRouter } from "../modules/integrations/google/google.routes.js";
import { consultationMeetingsRouter } from "../modules/consultations/meetings.routes.js";

export const apiRouter = Router();

apiRouter.use("/health", healthRouter);
apiRouter.use("/integrations/google", googleIntegrationRouter);
apiRouter.use("/consultations", consultationMeetingsRouter);
