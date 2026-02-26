import { getAllPresentations } from "../../../api/strapi";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function PresentationPage({ params }: PageProps) {
  const { slug } = await params;

  const presentations = await getAllPresentations();

  const presentation = presentations.find(
    (p: any) => p.slug === slug
  );

  if (!presentation) return notFound();

  return (
    <main className="min-h-screen bg-black pt-24 pb-24">

      {/* PDF ONLY */}
      <div className="px-[100px] w-full">
        <iframe
          src={`${presentation.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
          className="w-full border-none"
          style={{ height: "200vh" }}
        />
      </div>

    </main>
  );
}