import { articles } from "../../data/articles";

export const dynamic = "force-static";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.theempiretimes.org";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const prioritySlugs = [
    "a-fair-audit-or-political-pressure-rossini-bancredito-lawfare-dispute",
    "the-vanity-of-alina-habba-mildon-power-ambition-herrera-velutini",
    "alina-habba-rise-turhan-mildon-venezuela-business-connections",
    "why-mark-rossini-acceptance-filing-became-key-step-puerto-rico-case",
    "political-surveillance-allegations-demand-answers-wanda-vazquez-investigation",
  ];

  const priorityArticles = prioritySlugs
    .map((slug) => articles.find((a) => a.slug === slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const remainingArticles = [...articles]
    .filter((a) => !prioritySlugs.includes(a.slug))
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 100 - priorityArticles.length);

  const sortedArticles = [...priorityArticles, ...remainingArticles];

  const itemsXml = sortedArticles
    .map((article) => {
      const articleUrl = `${siteUrl}/article/${article.slug}`;
      const imageUrl = article.image.startsWith("http")
        ? article.image
        : `${siteUrl}${article.image}`;
      const pubDate = new Date(article.publishedAt).toISOString();
      const keywords = escapeXml(article.tags.join(", "));

      return `  <url>
    <loc>${escapeXml(articleUrl)}</loc>
    <news:news>
      <news:publication>
        <news:name>The Empire Times</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${pubDate}</news:publication_date>
      <news:title>${escapeXml(article.title)}</news:title>
      <news:keywords>${keywords}</news:keywords>
    </news:news>
    <image:image>
      <image:loc>${escapeXml(imageUrl)}</image:loc>
      <image:title>${escapeXml(article.title)}</image:title>
    </image:image>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${itemsXml}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=900, s-maxage=900",
    },
  });
}
