import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
  CardHeader,
} from "@/components/ui/card";
import type PatientType from "@/types/patient";
import Appointment from "@/components/Appointment";

interface PatientProps {
  patient: PatientType;
}

export default function Patient({ patient }: PatientProps): React.ReactElement {
  return (
    <Card
      key={patient.id}
      className="bg-gradient-to-br from-white to-sky-50 hover:shadow-md transition-all duration-100 hover:outline-1"
    >
      <CardHeader>
        <CardTitle>
          <h2 className="text-lg font-bold">
            {patient.first_name} {patient.last_name}
          </h2>
        </CardTitle>
        <CardDescription>
          <p>Sex: {patient.sex}</p>
          <p>
            Age: {patient.age} (DOB: {patient.date_of_birth})
          </p>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <h3 className="text-base font-semibold mb-2">Appointments</h3>
        <div className="flex gap-2 overflow-x-scroll">
          {patient.appointments.length === 0 ? (
            <p>No upcoming appointments.</p>
          ) : (
            patient.appointments
              .sort(
                (a, b) =>
                  new Date(a.appointment_time).getTime() -
                  new Date(b.appointment_time).getTime()
              )
              .map((appointment) => {
                return (
                  <Appointment key={appointment.id} appointment={appointment} />
                );
              })
          )}
        </div>
      </CardContent>
    </Card>
  );
}
