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

export const product = defineType({
    name: "product",
    title: "Products",
    type: "document",
    groups: [
        { name: "content", title: "Product Content", default: true },
        { name: "seo", title: "SEO" },
    ],
    fields: [
        defineField({
            name: "name",
            title: "Product Name",
            type: "internationalizedArrayString",
            group: "content",
            validation: r => r.required(),
        }),
        defineField({
            name: "slug",
            title: "URL Slug",
            type: "slug",
            group: "content",
            options: { source: "name" },
            validation: r => r.required(),
        }),
        defineField({
            name: "description",
            title: "Description",
            type: "internationalizedArrayText",
            group: "content",
        }),
        defineField({
            name: "image",
            title: "Product Image",
            type: "image",
            options: { hotspot: true },
            group: "content",
        }),
        defineField({
            name: "imageAlt",
            title: "Image Alternative Text",
            type: "internationalizedArrayString",
            group: "content",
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
            localizedName: "name",
            slug: "slug.current",
            media: "image",
        },
        prepare({ localizedName, slug, media }) {
            return {
                title: getLocalizedTitle(localizedName),
                subtitle: `/${slug || "no-slug"}`,
                media,
            };
        },
    },
});