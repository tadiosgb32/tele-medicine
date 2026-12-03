import { AppError } from "../../shared/errors/app-error.js";
import { PatientsRepository } from "./patients.repository.js";
import type { CreatePatientDto } from "./patients.dto.js";

export class PatientsService {
  constructor(private readonly repository = new PatientsRepository()) {}
  create(data: CreatePatientDto) { return this.repository.create(data); }
  list() { return this.repository.list(); }
  async getById(id: string) {
    const patient = await this.repository.findById(id);
    if (!patient) throw new AppError("Patient not found.", 404, "PATIENT_NOT_FOUND");
    return patient;
  }
}
