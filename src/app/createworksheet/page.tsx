import type { Metadata } from "next";
import WorksheetCreator from "./WorksheetCreator";

export const metadata: Metadata = { title: "Crear fichas · Chispitas" };

export default function CreateWorksheetPage() {
  return <WorksheetCreator />;
}
