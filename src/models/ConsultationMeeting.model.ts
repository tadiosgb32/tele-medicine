import { prisma } from "../database/prisma.js";

export const ConsultationMeetingModel = {
  findByConsultationId(consultationId: string) {
    return prisma.consultationMeeting.findUnique({ where: { consultationId } });
  },
  create(data: {
    consultationId: string; doctorId: string; conferenceRequestId: string;
  }) {
    return prisma.consultationMeeting.create({ data });
  },
  updateStatus(id: string, status: "PENDING" | "READY" | "FAILED" | "CANCELLED" | "ENDED", meetingUrl?: string) {
    return prisma.consultationMeeting.update({
      where: { id }, data: { status, ...(meetingUrl ? { meetingUrl } : {}) }
    });
  }
};
