
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { localizedHref, type Locale } from "@/lib/locale";

type NavigationLink = {
    _key?: string;
    label: string;
    url: string;
    openInNewTab?: boolean;
};

type Props = {
    settings: {
        siteName?: string;
        aboutText?: string;
        footerText?: string;
        logo?: any;
        logoAlt?: string;
        mainColor?: string;
        footerNavigation?: NavigationLink[];
    } | null;
    locale: Locale;
};

export default function Footer({ settings, locale }: Props) {
    const brandColor = settings?.mainColor || "#071B70";
    const description = settings?.footerText || settings?.aboutText;
    const navigation = settings?.footerNavigation || [];

    return (
        <footer className="bg-[#071B70] px-6 py-16 text-white lg:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-2">
                    <div>
                        <Link href={`/${locale}`} className="inline-flex items-center">
                            {settings?.logo ? (
                                <Image
                                    src={urlFor(settings.logo).width(260).url()}
                                    alt={settings.logoAlt || settings.siteName || "Company logo"}
                                    width={160}
                                    height={64}
                                    className="h-12 w-auto object-contain"
                                    unoptimized
                                />
                            ) : (
                                <span className="text-2xl font-bold">
                                    {settings?.siteName || "Data4Life"}
                                </span>
                            )}
                        </Link>

                        {description && (
                            <p className="mt-6 max-w-lg text-sm leading-7 text-blue-100/80">
                                {description}
                            </p>
                        )}
                    </div>

                    {navigation.length > 0 && (
                        <nav aria-label="Footer navigation" className="flex flex-wrap content-start gap-x-8 gap-y-4 text-sm text-blue-100/90 md:justify-end">
                            {navigation.map((item, index) => {
                                const external = /^(https?:\/\/|mailto:|tel:)/i.test(item.url);
                                const href = external ? item.url : localizedHref(item.url, locale);
                                const key = item._key || `${item.url}-${index}`;

                                return external ? (
                                    <a
                                        key={key}
                                        href={href}
                                        target={item.openInNewTab ? "_blank" : undefined}
                                        rel={item.openInNewTab ? "noopener noreferrer" : undefined}
                                        className="transition-colors hover:text-white"
                                    >
                                        {item.label}
                                    </a>
                                ) : (
                                    <Link key={key} href={href} className="transition-colors hover:text-white">
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </nav>
                    )}
                </div>

                <div className="flex flex-col gap-4 pt-7 text-xs text-blue-100/60 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {new Date().getFullYear()} {settings?.siteName || "Data4Life"}
                    </p>
                    <p>
                        Independent case study demonstration. Not an official Data4Life website.
                    </p>
                    <span className="h-1 w-12 rounded-full" style={{ backgroundColor: brandColor }} />
                </div>
            </div>
        </footer>
    );
}
