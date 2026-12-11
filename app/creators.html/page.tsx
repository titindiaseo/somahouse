import { permanentRedirect } from "next/navigation";

export default function LegacyTreatmentDirectoryPage() {
  permanentRedirect("/treatments.html");
}
