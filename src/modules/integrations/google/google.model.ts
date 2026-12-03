export interface DoctorGoogleAccountModel {
  id: string;
  doctorId: string;
  googleSubject: string;
  googleEmail: string;
  status: "ACTIVE" | "DISCONNECTED" | "REAUTH_REQUIRED";
  connectedAt: Date;
}
