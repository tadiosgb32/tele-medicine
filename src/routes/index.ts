import { Router } from "express";
import { healthRouter } from "../modules/health/health.routes.js";
import { doctorsRouter } from "./Doctor.routes.js";
import { patientsRouter } from "./Patient.routes.js";
import { consultationsRouter } from "./Consultation.routes.js";
import { googleIntegrationRouter } from "./GoogleAuth.routes.js";
import { consultationMeetingsRouter } from "./Meeting.routes.js";

export const apiRouter = Router();

apiRouter.use("/health", healthRouter);
apiRouter.use("/doctors", doctorsRouter);
apiRouter.use("/patients", patientsRouter);
apiRouter.use("/consultations", consultationsRouter);
apiRouter.use("/integrations/google", googleIntegrationRouter);
apiRouter.use("/consultations", consultationMeetingsRouter);
