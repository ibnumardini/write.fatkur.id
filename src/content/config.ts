import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
    type: 'content',
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            publishDate: z.date(),
            draft: z.boolean().optional().default(false),
            tags: z.array(z.string()),
            description: z.string().optional(),
            lang: z.enum(['id', 'en']).optional().default('id'),
            cover: image().optional(),
            coverAlt: z.string().optional(),
        }),
});

export const collections = {
    blog
};
