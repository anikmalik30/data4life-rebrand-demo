
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SectionRenderer from "@/components/sections/SectionRenderer";
import { client } from "@/sanity/lib/client";
import { pageQuery, siteSettingsQuery } from "@/sanity/lib/queries";

export const instant = false;

type Props = {
  params: Promise<{ locale: string; slug?: string[] }>;
};

async function getPageData(path: string) {
  return client.fetch(pageQuery, { slug: path });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug = [] } = await params;

  if (locale !== "en") return {};

  const path = slug.join("/") || "home";

  const [page, settings] = await Promise.all([
    getPageData(path),
    client.fetch(siteSettingsQuery),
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

  if (locale !== "en") notFound();

  const path = slug.join("/") || "home";

  const [settings, page] = await Promise.all([
    client.fetch(siteSettingsQuery),
    getPageData(path),
  ]);

  if (!page) notFound();

  return (
    <>
      <Header settings={settings} product={page.product} />

      <main>
        {page.product && (
          <section className="bg-slate-950 px-6 py-24 text-white">
            <div className="mx-auto max-w-6xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal-300">
                Our solution
              </p>
              <h1 className="mt-4 text-5xl font-bold">
                {page.product.name}
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-slate-300">
                {page.product.description}
              </p>
            </div>
          </section>
        )}

        <SectionRenderer sections={page.sections || []} />
      </main>

      <Footer settings={settings} />
    </>
  );
}

