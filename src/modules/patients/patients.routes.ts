import { Router } from "express";
import { PatientsController } from "./patients.controller.js";

const controller = new PatientsController();
export const patientsRouter = Router();

// Protect these routes with authentication and role/permission middleware before production use.
patientsRouter.post("/", controller.create);
patientsRouter.get("/", controller.list);
patientsRouter.get("/:id", controller.getById);
