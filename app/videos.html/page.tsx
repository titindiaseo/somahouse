import { permanentRedirect } from "next/navigation";

export default function LegacyVideoLibraryPage() {
  permanentRedirect("/gallery.html");
}
