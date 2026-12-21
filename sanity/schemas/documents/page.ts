import { defineField, defineType } from "sanity";

function getLocalizedTitle(value: unknown): string {
    if (typeof value === "string") return value;

    if (Array.isArray(value)) {
        const english = value.find(
            (item: any) => item?.language === "en"
        );

        return (
            english?.value ||
            value.find((item: any) => item?.value)?.value ||
            "Untitled page"
        );
    }

    return "Untitled page";
}
export const page = defineType({
    name: "page",
    title: "Pages",
    type: "document",
    groups: [
        { name: "content", title: "Page Content", default: true },
        { name: "seo", title: "SEO" },
    ],
    fields: [
        defineField({
            name: "title",
            title: "Page Title",
            type: "internationalizedArrayString",
            group: "content",
            validation: r => r.required(),
        }),
        defineField({
            name: "slug",
            title: "URL Slug",
            type: "slug",
            group: "content",
            options: { source: "title" },
            validation: r => r.required(),
        }),
        defineField({
            name: "product",
            title: "Featured Product",
            type: "reference",
            group: "content",
            to: [{ type: "product" }],
        }),
        defineField({
            name: "sections",
            title: "Page Sections",
            type: "array",
            group: "content",
            description: "Add sections and drag them to change their order. Section content can be translated.",
            of: [
                { type: "heroSection" },
                { type: "textImageSection" },
                { type: "statsSection" },
                { type: "productCardsSection" },
                { type: "ctaSection" },
            ],
        }),
        defineField({
            name: "seoTitle",
            title: "SEO Title",
            type: "internationalizedArrayString",
            group: "seo",
        }),
        defineField({
            name: "seoDescription",
            title: "SEO Description",
            type: "internationalizedArrayText",
            group: "seo",
        }),
    ],
    preview: {
        select: {
            localizedTitle: "title",
            slug: "slug.current",
        },
        prepare({ localizedTitle, slug }) {
            return {
                title: getLocalizedTitle(localizedTitle),
                subtitle: `/${slug || "no-slug"}`,
            };
        },
    },
});