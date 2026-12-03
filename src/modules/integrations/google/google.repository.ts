import { prisma } from "../../../database/prisma.js";
export class GoogleAccountsRepository {
  findByDoctorId(doctorId: string) {
    return prisma.doctorGoogleAccount.findUnique({ where: { doctorId } });
  }
  upsertForDoctor(doctorId: string, data: {
    googleSubject: string; googleEmail: string; encryptedAccessToken?: string | null;
    encryptedRefreshToken: string; accessTokenExpiresAt?: Date | null; scopes: string[];
  }) {
    return prisma.doctorGoogleAccount.upsert({
      where: { doctorId }, create: { doctorId, ...data },
      update: { ...data, status: "ACTIVE" }
    });
  }
}
