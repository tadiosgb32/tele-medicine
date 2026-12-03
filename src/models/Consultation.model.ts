import { prisma } from "../database/prisma.js";

export const ConsultationModel = {
  create(data: {
    doctorId: string; patientId: string; title: string;
    description?: string; startsAt: Date; endsAt: Date;
  }) {
    return prisma.consultation.create({ data, include: { doctor: true, patient: true } });
  },
  findById(id: string) {
    return prisma.consultation.findUnique({
      where: { id }, include: { doctor: true, patient: true, meeting: true }
    });
  },
  findForDoctor(doctorId: string) {
    return prisma.consultation.findMany({
      where: { doctorId }, include: { patient: true, meeting: true },
      orderBy: { startsAt: "desc" }
    });
  }
};
