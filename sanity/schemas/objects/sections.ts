import { defineField, defineType } from "sanity";

export const heroSection = defineType({
    name: "heroSection",
    title: "Hero",
    type: "object",
    fields: [
        defineField({ name: "eyebrow", title: "Small Label", type: "internationalizedArrayString" }),
        defineField({ name: "heading", title: "Main Heading", type: "internationalizedArrayString", validation: r => r.required() }),
        defineField({ name: "description", title: "Description", type: "internationalizedArrayText" }),
        defineField({ name: "ctaLabel", title: "Button Label", type: "internationalizedArrayString" }),
        defineField({ name: "ctaUrl", title: "Button URL", type: "internationalizedArrayString" }),
    ],
    preview: {
        select: { heading: "heading" },
        prepare({ heading }) {
            return {
                title: heading?.find((item: { language: string }) => item.language === "en")?.value || "Hero section",
                subtitle: "Hero",
            };
        },
    },
});

export const textImageSection = defineType({
    name: "textImageSection",
    title: "Text and Image",
    type: "object",
    fields: [
        defineField({ name: "heading", title: "Heading", type: "internationalizedArrayString" }),
        defineField({ name: "body", title: "Text", type: "internationalizedArrayText" }),
        defineField({ name: "image", title: "Image", type: "image", options: { hotspot: true } }),
        defineField({ name: "imageAlt", title: "Image Alternative Text", type: "internationalizedArrayString" }),
    ],
    preview: {
        select: { heading: "heading", media: "image" },
        prepare({ heading, media }) {
            return {
                title: heading?.find((item: { language: string }) => item.language === "en")?.value || "Text and image",
                subtitle: "Text and Image",
                media,
            };
        },
    },
});

export const statsSection = defineType({
    name: "statsSection",
    title: "Statistics",
    type: "object",
    fields: [
        defineField({ name: "heading", title: "Section Heading", type: "internationalizedArrayString" }),
        defineField({
            name: "items",
            title: "Statistics",
            type: "array",
            of: [
                {
                    type: "object",
                    fields: [
                        defineField({ name: "value", title: "Value", type: "internationalizedArrayString" }),
                        defineField({ name: "label", title: "Label", type: "internationalizedArrayString" }),
                        defineField({ name: "source", title: "Source", type: "internationalizedArrayString" }),
                    ],
                    preview: {
                        select: { value: "value", label: "label" },
                        prepare({ value, label }) {
                            const englishValue = value?.find((item: { language: string }) => item.language === "en")?.value;
                            const englishLabel = label?.find((item: { language: string }) => item.language === "en")?.value;
                            return {
                                title: englishValue || "Statistic",
                                subtitle: englishLabel || "",
                            };
                        },
                    },
                },
            ],
        }),
    ],
    preview: {
        select: { heading: "heading" },
        prepare({ heading }) {
            return {
                title: heading?.find((item: { language: string }) => item.language === "en")?.value || "Statistics",
                subtitle: "Statistics",
            };
        },
    },
});

export const productCardsSection = defineType({
    name: "productCardsSection",
    title: "Product Cards",
    type: "object",
    fields: [
        defineField({ name: "heading", title: "Section Heading", type: "internationalizedArrayString" }),
        defineField({
            name: "products",
            title: "Products",
            type: "array",
            description: "Choose products from the Products collection.",
            of: [{ type: "reference", to: [{ type: "product" }] }],
        }),
    ],
    preview: {
        select: { heading: "heading", products: "products" },
        prepare({ heading, products }) {
            return {
                title: heading?.find((item: { language: string }) => item.language === "en")?.value || "Product cards",
                subtitle: `${products?.length || 0} products`,
            };
        },
    },
});

export const ctaSection = defineType({
    name: "ctaSection",
    title: "Call to Action",
    type: "object",
    fields: [
        defineField({ name: "heading", title: "Heading", type: "internationalizedArrayString" }),
        defineField({ name: "description", title: "Description", type: "internationalizedArrayText" }),
        defineField({ name: "buttonLabel", title: "Button Label", type: "internationalizedArrayString" }),
        defineField({ name: "buttonUrl", title: "Button URL", type: "internationalizedArrayString" }),
        defineField({
            name: "product",
            title: "Optional Product Reference",
            type: "reference",
            to: [{ type: "product" }],
        }),
    ],
    preview: {
        select: { heading: "heading" },
        prepare({ heading }) {
            return {
                title: heading?.find((item: { language: string }) => item.language === "en")?.value || "Call to action",
                subtitle: "Call to Action",
            };
        },
    },
});