import { Router } from "express";
import { ConsultationsController } from "./consultations.controller.js";
const controller = new ConsultationsController();
export const consultationsRouter = Router();
// Authentication middleware must populate req.user before these routes are enabled.
consultationsRouter.post("/", controller.create);
consultationsRouter.get("/mine", controller.listMine);
consultationsRouter.get("/:id", controller.getMine);
