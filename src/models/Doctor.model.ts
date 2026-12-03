import { prisma } from "../database/prisma.js";

export const DoctorModel = {
  create(data: { fullName: string; email: string }) {
    return prisma.doctor.create({ data });
  },
  findById(id: string) {
    return prisma.doctor.findUnique({ where: { id } });
  },
  findAll() {
    return prisma.doctor.findMany({ orderBy: { createdAt: "desc" } });
  },
  update(id: string, data: { fullName?: string; email?: string }) {
    return prisma.doctor.update({ where: { id }, data });
  },
  delete(id: string) {
    return prisma.doctor.delete({ where: { id } });
  }
};
