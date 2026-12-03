import { AppError } from "../../shared/errors/app-error.js";
import { DoctorsRepository } from "./doctors.repository.js";
import type { CreateDoctorDto, UpdateDoctorDto } from "./doctors.dto.js";

export class DoctorsService {
  constructor(private readonly repository = new DoctorsRepository()) {}

  async create(data: CreateDoctorDto) {
    const existing = await this.repository.findByEmail(data.email);
    if (existing) throw new AppError("A doctor with this email already exists.", 409, "DOCTOR_EMAIL_EXISTS");
    return this.repository.create(data);
  }

  async getById(id: string) {
    const doctor = await this.repository.findById(id);
    if (!doctor) throw new AppError("Doctor not found.", 404, "DOCTOR_NOT_FOUND");
    return doctor;
  }

  list() {
    return this.repository.list();
  }

  async update(id: string, data: UpdateDoctorDto) {
    await this.getById(id);
    return this.repository.update(id, data);
  }

  async delete(id: string) {
    await this.getById(id);
    return this.repository.delete(id);
  }
}
