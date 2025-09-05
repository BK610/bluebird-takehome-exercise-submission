import Header from "@/components/Header";
import { useLoaderData } from "react-router";
import PatientsList from "@/components/PatientsList";
import type PatientType from "@/types/patient";
import AddPatientForm from "@/components/AddPatientForm";
import AddAppointmentForm from "@/components/AddAppointmentForm";

function App(): React.ReactElement {
  const patients: PatientType[] = useLoaderData();

  return (
    <>
      <Header />
      <section className="flex flex-col gap-4 max-w-4xl mx-auto px-4 mb-6">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mt-10 bg-gradient-to-br from-amber-100 to-amber-200 rounded-lg p-4">
          <h1 className="text-2xl font-bold">Patients</h1>
          <div className="flex gap-2">
            <AddPatientForm />
            <AddAppointmentForm patients={patients} />
          </div>
        </div>
        <PatientsList patients={patients} />
      </section>
    </>
  );
}

export default App;
