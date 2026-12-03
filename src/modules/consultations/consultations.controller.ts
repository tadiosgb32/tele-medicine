import type { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { sendSuccess } from "../../shared/http/api-response.js";
import { AppError } from "../../shared/errors/app-error.js";
import { ConsultationsService } from "./consultations.service.js";
import type { AuthenticatedRequest } from "../../shared/types/authenticated-request.js";

const createSchema = z.object({
  patientId: z.uuid(),
  title: z.string().trim().min(3).max(200),
  description: z.string().max(5000).optional(),
  startsAt: z.iso.datetime(),
  endsAt: z.iso.datetime()
});

export class ConsultationsController {
  constructor(private readonly service = new ConsultationsService()) {}
  create = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user || req.user.role !== "DOCTOR") throw new AppError("Doctor authentication required.", 401, "UNAUTHENTICATED");
      return sendSuccess(res, await this.service.createForDoctor(req.user.id, createSchema.parse(req.body)), 201, "Consultation created");
    } catch (error) { next(error); }
  };
  listMine = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user || req.user.role !== "DOCTOR") throw new AppError("Doctor authentication required.", 401, "UNAUTHENTICATED");
      return sendSuccess(res, await this.service.listForDoctor(req.user.id));
    } catch (error) { next(error); }
  };
  getMine = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user || req.user.role !== "DOCTOR") throw new AppError("Doctor authentication required.", 401, "UNAUTHENTICATED");
      return sendSuccess(res, await this.service.getForDoctor(req.params.id, req.user.id));
    } catch (error) { next(error); }
  };
}
