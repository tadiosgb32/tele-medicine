// Application-level doctor model. Persistent fields and relations are defined in prisma/schema.prisma.
export interface DoctorModel {
  id: string;
  fullName: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}
