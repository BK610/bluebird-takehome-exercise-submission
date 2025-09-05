import type AppointmentType from "@/types/appointment";

export default interface PatientType {
  id: number;
  first_name: string;
  last_name: string;
  sex: "MALE" | "FEMALE" | "OTHER";
  date_of_birth: string;
  age: number;
  appointments: AppointmentType[];
}
