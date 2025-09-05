import type PatientType from "@/types/patient";
import Patient from "@/components/Patient";

interface PatientsListProps {
  patients: PatientType[];
}

export default function PatientsList({
  patients,
}: PatientsListProps): React.ReactElement {
  return (
    <div className="flex flex-col gap-4">
      {patients.length === 0 ? (
        <p>No patients found. Add a patient above to get started.</p>
      ) : (
        patients.map((patient: PatientType) => {
          return <Patient key={patient.id} patient={patient} />;
        })
      )}
    </div>
  );
}
