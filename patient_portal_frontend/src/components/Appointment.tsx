import type AppointmentType from "@/types/appointment";

interface AppointmentProps {
  appointment: AppointmentType;
}

export default function Appointment({
  appointment,
}: AppointmentProps): React.ReactElement {
  const formattedAppointmentDate = new Date(
    appointment.appointment_time
  ).toLocaleDateString();
  const formattedAppointmentTime = new Date(
    appointment.appointment_time
  ).toLocaleTimeString();

  return (
    <div className="flex flex-col min-w-fit gap-2 bg-gradient-to-br from-amber-100 to-amber-200 rounded-lg p-4 hover:shadow-sm hover:to-amber-300">
      <h4 className="font-semibold">{appointment.purpose}</h4>
      <p className="text-sm">
        On {formattedAppointmentDate}, at {formattedAppointmentTime}
      </p>
    </div>
  );
}
