import { articles } from "../../data/articles";
import { categories } from "../../data/categories";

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
    .slice(0, 50 - priorityArticles.length);

  const latestArticles = [...priorityArticles, ...remainingArticles];

  const itemsXml = latestArticles
    .map((article) => {
      const articleUrl = `${siteUrl}/article/${article.slug}`;
      const imageUrl = article.image.startsWith("http")
        ? article.image
        : `${siteUrl}${article.image}`;
      const category = categories.find((c) => c.id === article.categoryId);
      const pubDate = new Date(article.publishedAt).toUTCString();

      return `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${escapeXml(articleUrl)}</link>
      <guid isPermaLink="true">${escapeXml(articleUrl)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(category?.name || "News")}</category>
      <description>${escapeXml(article.excerpt)}</description>
      <media:content url="${escapeXml(imageUrl)}" medium="image" />
    </item>`;
    })
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
     xmlns:atom="http://www.w3.org/2005/Atom"
     xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>The Empire Times — Breaking US &amp; World News</title>
    <link>${siteUrl}</link>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Independent global journalism delivering rigorous, analytical reporting across American politics, technology, markets, world affairs, culture, and science.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${itemsXml}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=900, s-maxage=900",
    },
  });
}
