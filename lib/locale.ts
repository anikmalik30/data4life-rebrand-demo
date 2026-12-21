
export const supportedLocales = ["en", "de"] as const;

export type Locale = (typeof supportedLocales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
    return supportedLocales.includes(value as Locale);
}

export function localizedHref(
    href: string,
    locale: Locale,
): string {
    // Leave external links, anchors and special URLs unchanged.
    if (
        /^(https?:\/\/|mailto:|tel:|#)/i.test(href)
    ) {
        return href;
    }

    const [pathname, ...queryParts] = href.split("?");
    const query = queryParts.length ? `?${queryParts.join("?")}` : "";

    // Remove an existing locale prefix to avoid /en/de/about.
    const pathWithoutLocale = pathname.replace(/^\/(en|de)(?=\/|$)/, "");

    const normalizedPath =
        !pathWithoutLocale || pathWithoutLocale === "/"
            ? ""
            : pathWithoutLocale.startsWith("/")
                ? pathWithoutLocale
                : `/${pathWithoutLocale}`;

    return `/${locale}${normalizedPath}${query}`;
}
