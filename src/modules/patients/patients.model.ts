// Application-level patient model. Persistent fields and relations are defined in prisma/schema.prisma.
export interface PatientModel {
  id: string;
  fullName: string;
  email: string | null;
  createdAt: Date;
  updatedAt: Date;
}
