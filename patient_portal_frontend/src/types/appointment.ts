export default interface AppointmentType {
  id: number;
  purpose: "WELL VISIT" | "SICK VISIT";
  patient: number;
  appointment_time: Date;
  created_at: Date;
  updated_at: Date;
}
