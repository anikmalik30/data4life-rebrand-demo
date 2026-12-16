
import Image from "next/image";
import Link from "next/link";
import {urlFor} from "@/sanity/lib/image";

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
  items?: {value: string; label: string; source?: string}[];
  products?: Product[];
  product?: {name: string; slug: string} | null;
};

function HeroSection({section}: {section: Section}) {
  return (
    <section className="bg-slate-950 px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        {section.eyebrow && <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-teal-300">{section.eyebrow}</p>}
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">{section.heading}</h1>
        {section.description && <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{section.description}</p>}
        {section.ctaLabel && <Link href={section.ctaUrl || "#"} className="mt-8 inline-flex rounded-lg bg-teal-500 px-6 py-3 font-semibold text-slate-950 hover:bg-teal-400">{section.ctaLabel}</Link>}
      </div>
    </section>
  );
}

function TextImageSection({section}: {section: Section}) {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">{section.heading}</h2>
        <p className="mt-5 whitespace-pre-line leading-8 text-slate-600">{section.body}</p>
      </div>
      {section.image && <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
        <Image src={urlFor(section.image).width(1000).height(750).url()} alt={section.imageAlt || section.heading || ""} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw"/>
      </div>}
    </section>
  );
}

function StatsSection({section}: {section: Section}) {
  return (
    <section className="bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold text-slate-900">{section.heading}</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {section.items?.map((item, i) => <div key={i} className="rounded-xl border border-slate-200 bg-white p-6">
            <p className="text-4xl font-bold text-teal-700">{item.value}</p>
            <p className="mt-2 font-medium text-slate-800">{item.label}</p>
            {item.source && <p className="mt-3 text-xs text-slate-500">Source: {item.source}</p>}
          </div>)}
        </div>
      </div>
    </section>
  );
}

function ProductCardsSection({section}: {section: Section}) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-3xl font-bold text-slate-900">{section.heading}</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {section.products?.map(product => <Link key={product._id} href={`/en/solutions/${product.slug}`} className="rounded-2xl border border-slate-200 p-7 transition hover:border-teal-500">
          {product.image && <div className="relative mb-5 aspect-video overflow-hidden rounded-lg">
            <Image src={urlFor(product.image).width(800).height(450).url()} alt={product.imageAlt || `${product.name} product`} fill className="object-cover"/>
          </div>}
          <h3 className="text-xl font-bold text-slate-900">{product.name}</h3>
          <p className="mt-3 leading-7 text-slate-600">{product.description}</p>
          <span className="mt-5 inline-block font-semibold text-teal-700">Explore {product.name} →</span>
        </Link>)}
      </div>
    </section>
  );
}

function CtaSection({section}: {section: Section}) {
  const label = section.product ? `Explore ${section.product.name}` : section.buttonLabel;

  return (
    <section className="bg-teal-800 px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold">{section.heading}</h2>
        <p className="mt-4 max-w-2xl text-teal-100">{section.description}</p>
        {label && <Link href={section.product ? `/en/solutions/${section.product.slug}` : section.buttonUrl || "#"} className="mt-7 inline-flex rounded-lg bg-white px-6 py-3 font-semibold text-teal-900">{label}</Link>}
      </div>
    </section>
  );
}

export default function SectionRenderer({sections}: {sections: Section[]}) {
  return sections?.map(section => {
    switch (section._type) {
      case "heroSection": return <HeroSection key={section._key} section={section}/>;
      case "textImageSection": return <TextImageSection key={section._key} section={section}/>;
      case "statsSection": return <StatsSection key={section._key} section={section}/>;
      case "productCardsSection": return <ProductCardsSection key={section._key} section={section}/>;
      case "ctaSection": return <CtaSection key={section._key} section={section}/>;
      default: return null;
    }
  });
}
