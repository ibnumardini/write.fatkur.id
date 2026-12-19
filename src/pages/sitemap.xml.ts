import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

export const GET: APIRoute = async ({ site }) => {
    const base = site ?? new URL("https://write.fatkur.id");
    const posts = (await getCollection("blog"))
        .filter((p) => !p.data.draft)
        .sort(
            (a, b) =>
                b.data.publishDate.valueOf() - a.data.publishDate.valueOf(),
        );

    const tags = [...new Set(posts.flatMap((p) => p.data.tags))].sort();
    const latestDate = posts[0]?.data.publishDate.toISOString();

    const urls = [
        {
            loc: new URL("/", base).toString(),
            lastmod: latestDate,
        },
        ...posts.map((post) => ({
            loc: new URL(`/blog/${post.slug}/`, base).toString(),
            lastmod: post.data.publishDate.toISOString(),
        })),
        ...tags.map((tag) => ({
            loc: new URL(`/tag/${tag}/`, base).toString(),
            lastmod: latestDate,
        })),
    ];

    const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
    .map(
        (u) => `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ""}
  </url>`,
    )
    .join("\n")}
</urlset>
`;

    return new Response(body, {
        headers: { "Content-Type": "application/xml; charset=utf-8" },
    });
};
