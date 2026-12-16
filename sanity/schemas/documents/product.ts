
import { defineField, defineType } from "sanity";

export const product = defineType({
    name: "product",
    title: "Products",
    type: "document",
    fields: [
        defineField({ name: "name", type: "string", validation: r => r.required() }),
        defineField({ name: "slug", type: "slug", options: { source: "name" }, validation: r => r.required() }),
        defineField({ name: "description", type: "text" }),
        defineField({ name: "image", type: "image", options: { hotspot: true } }),
        defineField({ name: "imageAlt", type: "string" }),
        defineField({ name: "seoTitle", type: "string" }),
        defineField({ name: "seoDescription", type: "text" }),
    ],
    preview: {
        select: { title: "name", subtitle: "slug.current", media: "image" },
    },
});
