
import { defineField, defineType } from "sanity";

export const heroSection = defineType({
    name: "heroSection",
    title: "Hero",
    type: "object",
    fields: [
        defineField({ name: "eyebrow", type: "string" }),
        defineField({ name: "heading", type: "string", validation: r => r.required() }),
        defineField({ name: "description", type: "text" }),
        defineField({ name: "ctaLabel", type: "string" }),
        defineField({ name: "ctaUrl", type: "string" }),
    ],
});

export const textImageSection = defineType({
    name: "textImageSection",
    title: "Text and Image",
    type: "object",
    fields: [
        defineField({ name: "heading", type: "string" }),
        defineField({ name: "body", type: "text" }),
        defineField({ name: "image", type: "image", options: { hotspot: true } }),
        defineField({ name: "imageAlt", type: "string" }),
    ],
});

export const statsSection = defineType({
    name: "statsSection",
    title: "Statistics",
    type: "object",
    fields: [
        defineField({ name: "heading", type: "string" }),
        defineField({
            name: "items",
            type: "array",
            of: [{
                type: "object",
                fields: [
                    defineField({ name: "value", type: "string" }),
                    defineField({ name: "label", type: "string" }),
                    defineField({ name: "source", type: "string" }),
                ],
            }],
        }),
    ],
});

export const productCardsSection = defineType({
    name: "productCardsSection",
    title: "Product Cards",
    type: "object",
    fields: [
        defineField({ name: "heading", type: "string" }),
        defineField({
            name: "products",
            type: "array",
            of: [{ type: "reference", to: [{ type: "product" }] }],
        }),
    ],
});

export const ctaSection = defineType({
    name: "ctaSection",
    title: "Call to Action",
    type: "object",
    fields: [
        defineField({ name: "heading", type: "string" }),
        defineField({ name: "description", type: "text" }),
        defineField({ name: "buttonLabel", type: "string" }),
        defineField({ name: "buttonUrl", type: "string" }),
        defineField({
            name: "product",
            title: "Optional Product Reference",
            type: "reference",
            to: [{ type: "product" }],
        }),
    ],
});
