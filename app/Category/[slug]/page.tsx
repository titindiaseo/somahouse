import { permanentRedirect } from "next/navigation";

export default async function LegacyCategoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  permanentRedirect(`/treatments/${slug}`);
}
