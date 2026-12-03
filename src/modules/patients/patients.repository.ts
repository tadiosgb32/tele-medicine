import { prisma } from "../../database/prisma.js";
import type { CreatePatientDto } from "./patients.dto.js";

export class PatientsRepository {
  create(data: CreatePatientDto) {
    return prisma.patient.create({ data });
  }
  findById(id: string) {
    return prisma.patient.findUnique({ where: { id } });
  }
  list() {
    return prisma.patient.findMany({ orderBy: { createdAt: "desc" } });
  }
}
