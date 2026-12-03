import { prisma } from "../database/prisma.js";

export const PatientModel = {
  create(data: { fullName: string; email?: string }) {
    return prisma.patient.create({ data });
  },
  findById(id: string) {
    return prisma.patient.findUnique({ where: { id } });
  },
  findAll() {
    return prisma.patient.findMany({ orderBy: { createdAt: "desc" } });
  }
};
