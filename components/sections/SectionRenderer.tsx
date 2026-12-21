
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { localizedHref, type Locale } from "@/lib/locale";

type Product = {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: any;
  imageAlt?: string;
};

type Section = {
  _key: string;
  _type: string;
  heading?: string;
  eyebrow?: string;
  description?: string;
  body?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  buttonLabel?: string;
  buttonUrl?: string;
  image?: any;
  imageAlt?: string;
  items?: {
    value: string;
    label: string;
    source?: string;
  }[];
  products?: Product[];
  product?: {
    name: string;
    slug: string;
  } | null;
};

type SectionProps = {
  section: Section;
  locale: Locale;
  brandColor: string;
};

type Props = {
  sections: Section[];
  brandColor?: string;
  locale: Locale;
};

const NAVY = "#071B70";
const CORAL = "#E36F72";
const LAVENDER = "#F1F0F8";

function PrimaryButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="mt-8 inline-flex items-center justify-center rounded-full bg-[#071B70] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#102A91] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#071B70]"
    >
      {children}
      <span aria-hidden="true" className="ml-3 text-lg leading-none">→</span>
    </Link>
  );
}

function HeroSection({ section, locale }: SectionProps) {
  return (
    <section className="bg-white px-6 py-20 text-[#071B70] md:py-28 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          {section.eyebrow && (
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-[#E36F72]">
              {section.eyebrow}
            </p>
          )}

          <h1 className="max-w-3xl font-serif text-5xl leading-[1.12] tracking-tight md:text-6xl lg:text-7xl">
            {section.heading}
          </h1>

          {section.description && (
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 md:text-xl">
              {section.description}
            </p>
          )}

          {section.ctaLabel && (
            <PrimaryButton href={localizedHref(section.ctaUrl || "/", locale)}>
              {section.ctaLabel}
            </PrimaryButton>
          )}
        </div>

        {section.image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F1F0F8]">
            <Image
              src={urlFor(section.image).width(1200).height(900).url()}
              alt={section.imageAlt || section.heading || ""}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        )}
      </div>
    </section>
  );
}

function TextImageSection({ section }: SectionProps) {
  return (
    <section className="bg-white px-6 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          {section.eyebrow && (
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#E36F72]">
              {section.eyebrow}
            </p>
          )}

          <h2 className="max-w-2xl font-serif text-3xl leading-tight text-[#071B70] md:text-4xl lg:text-5xl">
            {section.heading}
          </h2>

          {section.body && (
            <p className="mt-6 max-w-xl whitespace-pre-line text-base leading-8 text-slate-600 md:text-lg">
              {section.body}
            </p>
          )}
        </div>

        {section.image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F1F0F8]">
            <Image
              src={urlFor(section.image).width(1200).height(900).url()}
              alt={section.imageAlt || section.heading || ""}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        )}
      </div>
    </section>
  );
}

function StatsSection({ section }: SectionProps) {
  return (
    <section className="bg-[#F1F0F8] px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-3xl font-serif text-3xl leading-tight text-[#071B70] md:text-4xl lg:text-5xl">
          {section.heading}
        </h2>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {section.items?.map((item, index) => (
            <div key={index} className="border-t border-[#071B70]/20 pt-6">
              <p className="font-serif text-4xl font-semibold tracking-tight text-[#071B70] md:text-5xl">
                {item.value}
              </p>

              <p className="mt-3 text-base font-medium text-[#071B70]">
                {item.label}
              </p>

              {item.source && (
                <p className="mt-4 text-xs leading-5 text-slate-500">
                  Source: {item.source}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCardsSection({ section, locale }: SectionProps) {
  return (
    <section className="bg-white px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-3xl font-serif text-3xl leading-tight text-[#071B70] md:text-4xl lg:text-5xl">
          {section.heading}
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {section.products?.map((product) => (
            <Link
              key={product._id}
              href={localizedHref(`/solutions/${product.slug}`, locale)}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#071B70]/20 hover:shadow-xl"
            >
              {product.image && (
                <div className="relative aspect-[16/9] overflow-hidden bg-[#F1F0F8]">
                  <Image
                    src={urlFor(product.image).width(1000).height(563).url()}
                    alt={product.imageAlt || `${product.name} product`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              )}

              <div className="p-7 md:p-8">
                <h3 className="text-2xl font-semibold text-[#071B70]">
                  {product.name}
                </h3>

                {product.description && (
                  <p className="mt-4 leading-7 text-slate-600">
                    {product.description}
                  </p>
                )}

                <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#071B70] transition-colors group-hover:text-[#E36F72]">
                  Explore {product.name}
                  <span aria-hidden="true" className="text-lg">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaSection({ section, locale }: SectionProps) {
  const label = section.product
    ? `Explore ${section.product.name}`
    : section.buttonLabel;

  const href = section.product?.slug
    ? `/solutions/${section.product.slug}`
    : section.buttonUrl || "/";

  return (
    <section className="bg-[#071B70] px-6 py-20 text-white md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#F2A1A1]">
            Get in touch
          </p>

          <h2 className="font-serif text-4xl leading-tight md:text-5xl lg:text-6xl">
            {section.heading}
          </h2>

          {section.description && (
            <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100/85 md:text-lg">
              {section.description}
            </p>
          )}

          {label && (
            <Link
              href={localizedHref(href, locale)}
              className="mt-9 inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#071B70] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F1F0F8] hover:shadow-lg"
            >
              {label}
              <span aria-hidden="true" className="ml-3 text-lg">→</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export default function SectionRenderer({
  sections,
  brandColor,
  locale,
}: Props) {
  const color = brandColor || NAVY;

  return (
    <>
      {sections?.map((section) => {
        const props = {
          section,
          locale,
          brandColor: color,
        };

        switch (section._type) {
          case "heroSection":
            return <HeroSection key={section._key} {...props} />;

          case "textImageSection":
            return <TextImageSection key={section._key} {...props} />;

          case "statsSection":
            return <StatsSection key={section._key} {...props} />;

          case "productCardsSection":
            return <ProductCardsSection key={section._key} {...props} />;

          case "ctaSection":
            return <CtaSection key={section._key} {...props} />;

          default:
            return null;
        }
      })}
    </>
  );
}
