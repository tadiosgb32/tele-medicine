import { Router } from "express";
import { DoctorsController } from "./doctors.controller.js";

const controller = new DoctorsController();
export const doctorsRouter = Router();

// Protect these routes with authentication and role/permission middleware before production use.
doctorsRouter.post("/", controller.create);
doctorsRouter.get("/", controller.list);
doctorsRouter.get("/:id", controller.getById);
doctorsRouter.patch("/:id", controller.update);
doctorsRouter.delete("/:id", controller.delete);
