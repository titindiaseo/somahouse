import { permanentRedirect } from "next/navigation";

export default function LegacyDirectoryPage() {
  permanentRedirect("/treatments.html");
}
