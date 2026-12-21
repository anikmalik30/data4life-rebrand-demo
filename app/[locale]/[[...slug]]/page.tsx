
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SectionRenderer from "@/components/sections/SectionRenderer";
import { sanityFetch } from "@/sanity/lib/live";
import { pageQuery, siteSettingsQuery } from "@/sanity/lib/queries";
import { isLocale, type Locale } from "@/lib/locale";

type Product = {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: any;
  imageAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
};

type SiteSettings = {
  siteName?: string;
  aboutText?: string;
  mainColor?: string;
  logo?: any;
} | null;

type PageData = {
  _id: string;
  title: string;
  slug: string;
  seoTitle?: string;
  seoDescription?: string;
  product?: Product | null;
  sections?: any[];
} | null;

type Props = {
  params: Promise<{ locale: string; slug?: string[] }>;
};

async function getPageData(
  path: string,
  language: string,
  stega = true
): Promise<PageData> {
  const { data } = await sanityFetch({
    query: pageQuery,
    params: {
      slug: path,
      language,
    },
    stega,
  });

  return data as PageData;
}

async function getSiteSettings(): Promise<SiteSettings> {
  const { data } = await sanityFetch({
    query: siteSettingsQuery,
  });

  return data as SiteSettings;
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale, slug = [] } = await params;

  if (!isLocale(locale)) return {};

  const path = slug.join("/") || "home";

  const [page, settings] = await Promise.all([
    getPageData(path, locale, false),
    getSiteSettings(),
  ]);

  if (!page) return {};

  const product = page.product;

  const title =
    product?.seoTitle ||
    (product
      ? `${product.name} | ${settings?.siteName || "Data4Life"}`
      : page.seoTitle || page.title);

  const description =
    product?.seoDescription ||
    product?.description ||
    page.seoDescription ||
    settings?.aboutText;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: settings?.siteName,
      type: "website",
    },
  };
}

export default async function DynamicPage({ params }: Props) {
  const { locale, slug = [] } = await params;

  if (!isLocale(locale)) notFound();

  const path = slug.join("/") || "home";

  const [settings, page] = await Promise.all([
    getSiteSettings(),
    getPageData(path, locale),
  ]);
  if (!page) notFound();

  return (
    <>
      <Header
        settings={settings}
        locale={locale as Locale}
        currentPath={path}
      />

      <main>

        <SectionRenderer
          sections={page.sections || []}
          brandColor={settings?.mainColor}
          locale={locale as Locale}
        />
      </main>

      <Footer
        settings={settings}
        locale={locale as Locale}
      />
    </>
  );
}
