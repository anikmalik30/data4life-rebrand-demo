
import { createClient } from "next-sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION;

if (!projectId) {
    throw new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID");
}

if (!dataset) {
    throw new Error("Missing NEXT_PUBLIC_SANITY_DATASET");
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const client = createClient({
    projectId,
    dataset,
    apiVersion: apiVersion || "2026-02-01",
    useCdn: false,
    stega: {
        studioUrl: `${siteUrl}/studio`,
    },
});
