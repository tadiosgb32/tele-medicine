import type { ConsultationStatus } from "@prisma/client";

export interface ConsultationModel {
  id: string;
  doctorId: string;
  patientId: string;
  title: string;
  description: string | null;
  startsAt: Date;
  endsAt: Date;
  status: ConsultationStatus;
  createdAt: Date;
  updatedAt: Date;
}
