import { prisma } from "../../database/prisma.js";
import type { CreateDoctorDto, UpdateDoctorDto } from "./doctors.dto.js";

export class DoctorsRepository {
  create(data: CreateDoctorDto) {
    return prisma.doctor.create({ data });
  }

  findById(id: string) {
    return prisma.doctor.findUnique({ where: { id } });
  }

  findByEmail(email: string) {
    return prisma.doctor.findUnique({ where: { email } });
  }

  list() {
    return prisma.doctor.findMany({ orderBy: { createdAt: "desc" } });
  }

  update(id: string, data: UpdateDoctorDto) {
    return prisma.doctor.update({ where: { id }, data });
  }

  delete(id: string) {
    return prisma.doctor.delete({ where: { id } });
  }
}
