import type { Request, Response, NextFunction } from "express";
import { sendSuccess } from "../../shared/http/api-response.js";
import { DoctorsService } from "./doctors.service.js";
import { createDoctorSchema, updateDoctorSchema } from "./doctors.validator.js";

export class DoctorsController {
  constructor(private readonly service = new DoctorsService()) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const input = createDoctorSchema.parse(req.body);
      return sendSuccess(res, await this.service.create(input), 201, "Doctor created");
    } catch (error) { next(error); }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try { return sendSuccess(res, await this.service.getById(req.params.id)); }
    catch (error) { next(error); }
  };

  list = async (_req: Request, res: Response, next: NextFunction) => {
    try { return sendSuccess(res, await this.service.list()); }
    catch (error) { next(error); }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const input = updateDoctorSchema.parse(req.body);
      return sendSuccess(res, await this.service.update(req.params.id, input));
    } catch (error) { next(error); }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try { await this.service.delete(req.params.id); return res.status(204).send(); }
    catch (error) { next(error); }
  };
}
