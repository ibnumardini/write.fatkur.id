import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import config from "../config.json";
import { format, getExcerpt, getLanguageLabel } from "../lib/utils";

export const GET: APIRoute = async ({ site }) => {
    const base = site ?? new URL("https://write.fatkur.id");
    const posts = (await getCollection("blog"))
        .filter((p) => !p.data.draft)
        .sort(
            (a, b) =>
                b.data.publishDate.valueOf() - a.data.publishDate.valueOf(),
        );

    const tags = [...new Set(posts.flatMap((p) => p.data.tags))].sort();

    const postLines = posts.map((post) => {
        const url = new URL(`/blog/${post.slug}/`, base).toString();
        const date = format(post.data.publishDate, "yyyy-MM-dd");
        const lang = getLanguageLabel(post.data.lang ?? "id");
        const excerpt = getExcerpt(post.body, post.data.description, 160);
        const tagList = post.data.tags.map((t) => `#${t}`).join(" ");
        return `- [${post.data.title}](${url}) (${date}, ${lang}, ${tagList}): ${excerpt}`;
    });

    const tagLines = tags.map((tag) => {
        const url = new URL(`/tag/${tag}/`, base).toString();
        return `- [#${tag}](${url})`;
    });

    const lines = [
        `# ${config.title}`,
        "",
        `> ${config.description} Written by ${config.author}.`,
        "",
        "## About",
        "",
        `- Author: ${config.author}`,
        `- Website: ${config.personal_website}`,
        config.github ? `- GitHub: ${config.github}` : null,
        config.x ? `- X: ${config.x}` : null,
        config.email ? `- Email: mailto:${config.email}` : null,
        `- Sitemap: ${new URL("/sitemap.xml", base).toString()}`,
        "",
        "## Posts",
        "",
        ...postLines,
        "",
        "## Topics",
        "",
        ...tagLines,
        "",
    ].filter((line) => line !== null);

    return new Response(lines.join("\n"), {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
};
