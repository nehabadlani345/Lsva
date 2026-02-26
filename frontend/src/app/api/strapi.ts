const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

/* ===================== HELPER ===================== */

function extractPlainText(richText: any): string {
  if (!Array.isArray(richText)) return "";

  return richText
    .map((block) =>
      block.children?.map((child: any) => child.text).join("") || ""
    )
    .join("\n");
}

/* ===================== PROJECTS ===================== */

export interface Project {
 id: number;
  title: string;
  slug: string;
  featured: boolean;
  coverImage?: string;
  location?: string;
  description?: string;
}

export async function getAllProjects(): Promise<Project[]> {
  const res = await fetch(
    `${STRAPI_URL}/api/projects?populate=*`,
    { cache: "no-store" }
  );

  if (!res.ok) return [];

  const json = await res.json();

  return json.data.map((item: any) => ({
    id: item.id,
    title: item.title ?? "",
    slug: item.slug ?? "",
    description: extractPlainText(item.description),
    featured: item.featured ?? false,
    coverImage: item.coverImage?.url
      ? `${STRAPI_URL}${item.coverImage.url}`
      : null,

       images:
      item.images?.map((img: any) =>
        img.url
          ? `${process.env.NEXT_PUBLIC_STRAPI_URL}${img.url}`
          : ""
      ) || [],
  }));
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const res = await fetch(
    `${STRAPI_URL}/api/projects?filters[featured][$eq]=true&populate=coverImage`,
    { cache: "no-store" }
  );

  if (!res.ok) return [];

  const json = await res.json();

  return json.data.map((item: any) => ({
    id: item.id,
    title: item.title ?? "",
    slug: item.slug ?? "",
    description: extractPlainText(item.description),
    featured: item.featured ?? false,
    coverImage: item.coverImage?.url
      ? `${STRAPI_URL}${item.coverImage.url}`
      : null,
  }));
}

export async function getNonFeaturedProjects() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/projects?filters[featured][$eq]=false&populate=*`,
    { cache: "no-store" }
  );

  if (!res.ok) return [];

  const json = await res.json();

  return json.data.map((item: any) => ({
    id: item.id,
    title: item.title,
    slug: item.slug,
    location: item.location,
    year: item.year,
    description: item.description,
    heroImage: item.coverImage?.url
      ? `${process.env.NEXT_PUBLIC_STRAPI_URL}${item.coverImage.url}`
      : "",
    gallery: item.gallery?.map((img: any) =>
      `${process.env.NEXT_PUBLIC_STRAPI_URL}${img.url}`
    ) || [],
  }));
}

// ==============================
// GET ALL PRESENTATIONS
// ==============================

export async function getAllPresentations() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/presentations?populate=*`,
    { cache: "no-store" }
  );

  if (!res.ok) return [];

  const data = await res.json();

  return data.data.map((item: any) => ({
    id: item.id,

    // IMPORTANT: Strapi v5 safe access
    title: item.title || item.attributes?.title || "",
    slug: item.slug || item.attributes?.slug || null,
    year: item.year || item.attributes?.year || "",

    coverImage:
      item.coverImage?.url
        ? `${process.env.NEXT_PUBLIC_STRAPI_URL}${item.coverImage.url}`
        : item.attributes?.coverImage?.data?.attributes?.url
        ? `${process.env.NEXT_PUBLIC_STRAPI_URL}${item.attributes.coverImage.data.attributes.url}`
        : "",

    pdfUrl:
      item.pdfFile?.url
        ? `${process.env.NEXT_PUBLIC_STRAPI_URL}${item.pdfFile.url}`
        : item.attributes?.pdfFile?.data?.attributes?.url
        ? `${process.env.NEXT_PUBLIC_STRAPI_URL}${item.attributes.pdfFile.data.attributes.url}`
        : "",
  }));
}
/* ===================== NEWSLETTERS ===================== */

export interface Newsletter {
  id: number;
  title: string;
  slug: string;
  featured: boolean;
  coverImage: string | null;
  pdfUrl: string | null;
}


export async function getFeaturedNewsletters(): Promise<Newsletter[]> {
  const res = await fetch(
  `${STRAPI_URL}/api/newsletters?filters[featured][$eq]=true&populate[coverImage]=true&populate[pdfFile]=true`,
  { cache: "no-store" }
);


  if (!res.ok) {
    console.error("Newsletter fetch failed:", res.status);
    return [];
  }

  const json = await res.json();

  if (!json?.data || !Array.isArray(json.data)) {
    console.error("Unexpected newsletter structure:", json);
    return [];
  }

  return json.data.map((item: any) => {
    return {
      id: item.id,
      title: item.title ?? "",
      slug: item.slug ?? "",
      featured: item.featured ?? false,
      coverImage: item.coverImage?.url
        ? `${STRAPI_URL}${item.coverImage.url}`
        : null,
      pdfUrl: item.pdfFile?.url
        ? `${STRAPI_URL}${item.pdfFile.url}`
        : null,
    };
  });
}
