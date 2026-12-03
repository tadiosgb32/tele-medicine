import type { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { sendSuccess } from "../../shared/http/api-response.js";
import { PatientsService } from "./patients.service.js";

const createPatientSchema = z.object({ fullName: z.string().trim().min(2).max(160), email: z.email().optional() });

export class PatientsController {
  constructor(private readonly service = new PatientsService()) {}
  create = async (req: Request, res: Response, next: NextFunction) => {
    try { return sendSuccess(res, await this.service.create(createPatientSchema.parse(req.body)), 201, "Patient created"); }
    catch (error) { next(error); }
  };
  list = async (_req: Request, res: Response, next: NextFunction) => {
    try { return sendSuccess(res, await this.service.list()); } catch (error) { next(error); }
  };
  getById = async (req: Request, res: Response, next: NextFunction) => {
    try { return sendSuccess(res, await this.service.getById(req.params.id)); } catch (error) { next(error); }
  };
}
