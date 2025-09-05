import { createBrowserRouter, type DataRouter } from "react-router";
import App from "@/App";
import type PatientType from "@/types/patient";

export const router: DataRouter = createBrowserRouter([
  {
    path: "/",
    loader: async () => {
      const patients: PatientType[] = await getData(
        "http://localhost:8000/api/patients/?format=json"
      );
      return patients;
    },
    Component: App,
  },
]);

/**
 * Helper function to fetch data from the provided URL.
 * Used for data loading from the API.
 **/
async function getData(url: string): Promise<any> {
  const response = await fetch(url);
  const data = await response.json();

  return data;
}
