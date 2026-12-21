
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
    logo?: any;
    logoAlt?: string;
    mainColor?: string;
    headerNavigation?: NavigationLink[];
    headerCtaLabel?: string;
    headerCtaUrl?: string;
  } | null;
  locale: Locale;
  currentPath: string;
};

function HeaderLink({
  item,
  locale,
}: {
  item: NavigationLink;
  locale: Locale;
}) {
  const external = /^(https?:\/\/|mailto:|tel:)/i.test(item.url);
  const href = external ? item.url : localizedHref(item.url, locale);

  const className = "whitespace-nowrap transition-colors hover:opacity-70";

  if (external) {
    return (
      <a
        href={href}
        target={item.openInNewTab ? "_blank" : undefined}
        rel={item.openInNewTab ? "noopener noreferrer" : undefined}
        className={className}
      >
        {item.label}
      </a>
    );
  }

  return (
    <Link
      href={href}
      target={item.openInNewTab ? "_blank" : undefined}
      rel={item.openInNewTab ? "noopener noreferrer" : undefined}
      className={className}
    >
      {item.label}
    </Link>
  );
}

export default function Header({
  settings,
  locale,
  currentPath,
}: Props) {
  const brandColor = settings?.mainColor || "#071B70";
  const navigation = settings?.headerNavigation || [];

  const otherLocale = locale === "en" ? "de" : "en";
  const currentLocalizedPath =
    currentPath === "home" ? "" : `/${currentPath}`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4 lg:px-8">
        <Link href={`/${locale}`} className="flex shrink-0 items-center">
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
            <span className="text-2xl font-bold tracking-tight" style={{ color: brandColor }}>
              {settings?.siteName || "Data4Life"}
            </span>
          )}
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 text-sm font-medium text-slate-800 md:flex">
          {navigation.map((item, index) => (
            <HeaderLink
              key={item._key || `${item.url}-${index}`}
              item={item}
              locale={locale}
            />
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-4">
          <div className="flex items-center gap-1 text-sm font-medium">
            <Link
              href={`/en${currentLocalizedPath}`}
              className={locale === "en" ? "font-bold text-[#071B70]" : "text-slate-500 hover:text-[#071B70]"}
              aria-label="Switch to English"
            >
              EN
            </Link>
            <span className="text-slate-300">/</span>
            <Link
              href={`/de${currentLocalizedPath}`}
              className={locale === "de" ? "font-bold text-[#071B70]" : "text-slate-500 hover:text-[#071B70]"}
              aria-label="Switch to German"
            >
              DE
            </Link>
          </div>

          {settings?.headerCtaLabel && settings?.headerCtaUrl && (
            <Link
              href={localizedHref(settings.headerCtaUrl, locale)}
              className="hidden rounded-full px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-85 sm:inline-flex"
              style={{ backgroundColor: brandColor }}
            >
              {settings.headerCtaLabel}
            </Link>
          )}
        </div>
      </div>

      {navigation.length > 0 && (
        <nav aria-label="Mobile navigation" className="flex gap-6 overflow-x-auto border-t border-slate-100 px-6 py-3 text-sm font-medium text-slate-700 md:hidden">
          {navigation.map((item, index) => (
            <HeaderLink
              key={item._key || `${item.url}-${index}`}
              item={item}
              locale={locale}
            />
          ))}
        </nav>
      )}
    </header>
  );
}
