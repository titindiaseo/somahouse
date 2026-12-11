import { permanentRedirect } from "next/navigation";

export default function LegacyProfilePage() {
  permanentRedirect("/treatments.html");
}
