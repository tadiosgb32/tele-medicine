import { AppError } from "../../shared/errors/app-error.js";
import { ConsultationsRepository } from "./consultations.repository.js";
import type { CreateConsultationDto } from "./consultations.dto.js";

export class ConsultationsService {
  constructor(private readonly repository = new ConsultationsRepository()) {}
  createForDoctor(doctorId: string, data: CreateConsultationDto) {
    if (new Date(data.endsAt) <= new Date(data.startsAt)) {
      throw new AppError("Consultation end time must be after its start time.", 400, "INVALID_CONSULTATION_TIME");
    }
    return this.repository.create(doctorId, data);
  }
  async getForDoctor(consultationId: string, doctorId: string) {
    const consultation = await this.repository.findById(consultationId);
    if (!consultation || consultation.doctorId !== doctorId) {
      throw new AppError("Consultation not found.", 404, "CONSULTATION_NOT_FOUND");
    }
    return consultation;
  }
  listForDoctor(doctorId: string) { return this.repository.listForDoctor(doctorId); }
}
