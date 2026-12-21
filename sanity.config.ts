import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { presentationTool } from "sanity/presentation";
import { visionTool } from "@sanity/vision";
import { internationalizedArray } from "sanity-plugin-internationalized-array";

import { schemaTypes } from "./sanity/schemas";
import { resolve } from "./sanity/presentation/resolve";

const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default defineConfig({
    name: "data4life-rebrand-demo",
    title: "Data4Life Rebrand Demo",
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
    basePath: "/studio",
    plugins: [
        structureTool(),

        internationalizedArray({
            languages: [
                { id: "en", title: "English" },
                { id: "de", title: "German" },
            ],
            fieldTypes: ["string", "text"],
            buttonLocations: ["field", "document"],
            buttonAddAll: false,
            languageDisplay: "titleOnly",
        }),

        presentationTool({
            resolve,
            previewUrl: {
                initial: siteUrl,
                previewMode: {
                    enable: "/api/draft-mode/enable",
                },
            },
        }),

        visionTool(),
    ],
    schema: {
        types: schemaTypes,
    },
});