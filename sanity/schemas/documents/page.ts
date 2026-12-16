
import { defineField, defineType } from "sanity";

export const page = defineType({
    name: "page",
    title: "Pages",
    type: "document",
    fields: [
        defineField({
            name: "title",
            title: "Page Title",
            type: "string",
            validation: r => r.required(),
        }),
        defineField({
            name: "slug",
            type: "slug",
            options: { source: "title" },
            validation: r => r.required(),
        }),
        defineField({
            name: "product",
            title: "Featured Product",
            type: "reference",
            to: [{ type: "product" }],
        }),
        defineField({
            name: "seoTitle",
            type: "string",
        }),
        defineField({
            name: "seoDescription",
            type: "text",
        }),
        defineField({
            name: "sections",
            type: "array",
            of: [
                { type: "heroSection" },
                { type: "textImageSection" },
                { type: "statsSection" },
                { type: "productCardsSection" },
                { type: "ctaSection" },
            ],
        }),
    ],
    preview: {
        select: {
            title: "title",
            subtitle: "slug.current",
        },
    },
});
