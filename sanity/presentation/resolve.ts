
import {
    defineLocations,
    type PresentationPluginOptions,
} from "sanity/presentation";

function getLocalizedValue(value: unknown): string {
    if (typeof value === "string") return value;

    if (Array.isArray(value)) {
        const english = value.find(
            (item: any) => item?.language === "en"
        );

        return (
            english?.value ||
            value.find((item: any) => item?.value)?.value ||
            "Untitled"
        );
    }

    return "Untitled";
}

export const resolve: PresentationPluginOptions["resolve"] = {
    locations: {
        page: defineLocations({
            select: {
                localizedTitle: "title",
                slug: "slug.current",
            },
            resolve: (document) => {
                const slug = document?.slug;

                if (!slug) return { locations: [] };

                return {
                    locations: [
                        {
                            title: getLocalizedValue(document?.localizedTitle),
                            href: slug === "home" ? "/en" : `/en/${slug}`,
                        },
                    ],
                };
            },
        }),

        product: defineLocations({
            select: {
                localizedTitle: "name",
                slug: "slug.current",
            },
            resolve: (document) => {
                const slug = document?.slug;

                if (!slug) return { locations: [] };

                return {
                    locations: [
                        {
                            title: getLocalizedValue(document?.localizedTitle),
                            href: `/en/solutions/${slug}`,
                        },
                    ],
                };
            },
        }),
    },
};
