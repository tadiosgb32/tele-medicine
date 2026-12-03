export interface CreateDoctorDto {
  fullName: string;
  email: string;
}

export interface UpdateDoctorDto {
  fullName?: string;
  email?: string;
}
