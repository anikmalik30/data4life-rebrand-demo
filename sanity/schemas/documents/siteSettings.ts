
import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
    name: "siteSettings",
    title: "Site Settings",
    type: "document",
    fields: [
        defineField({ name: "siteName", title: "Company Name", type: "string" }),
        defineField({ name: "aboutText", title: "About Data4Life", type: "text" }),
        defineField({ name: "mainColor", title: "Main Brand Colour", type: "string" }),
        defineField({ name: "logo", type: "image" }),
    ],
});
