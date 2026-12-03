export interface CreateConsultationDto {
  patientId: string;
  title: string;
  description?: string;
  startsAt: string;
  endsAt: string;
}
