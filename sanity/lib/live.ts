
import { defineLive } from "next-sanity/live";
import { client } from "@/sanity/lib/client";

if (!process.env.SANITY_API_READ_TOKEN) {
    throw new Error("Missing SANITY_API_READ_TOKEN");
}

export const { sanityFetch, SanityLive } = defineLive({
    client,
    serverToken: process.env.SANITY_API_READ_TOKEN,
    browserToken: process.env.SANITY_API_READ_TOKEN,
});
