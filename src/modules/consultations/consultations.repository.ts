import { prisma } from "../../database/prisma.js";
import type { CreateConsultationDto } from "./consultations.dto.js";

export class ConsultationsRepository {
  create(doctorId: string, data: CreateConsultationDto) {
    return prisma.consultation.create({
      data: {
        doctorId,
        patientId: data.patientId,
        title: data.title,
        description: data.description,
        startsAt: new Date(data.startsAt),
        endsAt: new Date(data.endsAt)
      },
      include: { patient: true, doctor: true }
    });
  }
  findById(id: string) {
    return prisma.consultation.findUnique({ where: { id }, include: { patient: true, doctor: true, meeting: true } });
  }
  listForDoctor(doctorId: string) {
    return prisma.consultation.findMany({
      where: { doctorId },
      include: { patient: true, meeting: true },
      orderBy: { startsAt: "desc" }
    });
  }
}
