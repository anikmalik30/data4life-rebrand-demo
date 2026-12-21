
import { defineField, defineType } from "sanity";


const navigationLink = {
    type: "object" as const,
    fields: [
        defineField({
            name: "product",
            title: "Linked Product",
            description: "Select this to use the product's current name and URL automatically.",
            type: "reference",
            to: [{ type: "product" }],
        }),
        defineField({
            name: "label",
            title: "Link Label",
            description: "Used for ordinary links. A linked product supplies its own name.",
            type: "string",
        }),
        defineField({
            name: "url",
            title: "Destination URL",
            description: "Used for ordinary links. A linked product supplies its own URL.",
            type: "string",
        }),
        defineField({
            name: "openInNewTab",
            title: "Open in New Tab",
            type: "boolean",
            initialValue: false,
        }),
    ],
    preview: {
        select: {
            title: "label",
            url: "url",
            productName: "product.name",
        },
        prepare({ title, url, productName }: any) {
            const name = Array.isArray(productName)
                ? productName.find((item: any) => item.language === "en")?.value ||
                productName[0]?.value
                : productName;

            return {
                title: name || title || "Navigation link",
                subtitle: url || (name ? "Linked product" : "No destination"),
            };
        },
    },
};


export const siteSettings = defineType({
    name: "siteSettings",
    title: "Site Settings",
    type: "document",
    groups: [
        { name: "brand", title: "Brand" },
        { name: "header", title: "Header" },
        { name: "footer", title: "Footer" },
    ],
    fields: [
        defineField({
            name: "siteName",
            title: "Company Name",
            type: "string",
            group: "brand",
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "aboutText",
            title: "About Text",
            description: "Short company description used across the website.",
            type: "text",
            rows: 3,
            group: "brand",
        }),
        defineField({
            name: "mainColor",
            title: "Main Brand Colour",
            type: "string",
            group: "brand",
            description: "Hex colour, for example #071B70.",
            validation: (Rule) =>
                Rule.regex(/^#([0-9A-Fa-f]{6})$/, {
                    name: "hex colour",
                    invert: false,
                }),
        }),
        defineField({
            name: "logo",
            title: "Company Logo",
            type: "image",
            options: { hotspot: true },
            group: "brand",
        }),
        defineField({
            name: "logoAlt",
            title: "Logo Alternative Text",
            type: "string",
            group: "brand",
        }),
        defineField({
            name: "headerNavigation",
            title: "Header Navigation",
            description: "Add, remove and reorder header navigation links.",
            type: "array",
            of: [navigationLink],
            group: "header",
        }),
        defineField({
            name: "headerCtaLabel",
            title: "Header Button Label",
            type: "string",
            group: "header",
        }),
        defineField({
            name: "headerCtaUrl",
            title: "Header Button Destination",
            type: "string",
            group: "header",
        }),
        defineField({
            name: "footerText",
            title: "Footer Description",
            type: "text",
            rows: 3,
            group: "footer",
        }),
        defineField({
            name: "footerNavigation",
            title: "Footer Navigation",
            description: "Add, remove and reorder footer links.",
            type: "array",
            of: [navigationLink],
            group: "footer",
        }),
    ],
});
