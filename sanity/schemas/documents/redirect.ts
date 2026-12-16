
import { defineField, defineType } from "sanity";

export const redirect = defineType({
    name: "redirect",
    title: "Redirects",
    type: "document",
    fields: [
        defineField({ name: "source", type: "string", validation: r => r.required() }),
        defineField({ name: "destination", type: "string", validation: r => r.required() }),
        defineField({ name: "permanent", type: "boolean", initialValue: true }),
    ],
    preview: {
        select: { title: "source", subtitle: "destination" },
    },
});
