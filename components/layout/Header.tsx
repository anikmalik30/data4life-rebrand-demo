
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";

type Props = {
    settings: {
        siteName?: string;
        logo?: any;
        mainColor?: string;
    } | null;
    product: {
        name?: string;
        slug?: string;
    } | null;
};

export default function Header({ settings, product }: Props) {
    return (
        <header className="border-b border-slate-200 bg-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-5">
                <Link href="/en" className="flex items-center gap-3 text-xl font-bold text-slate-900">
                    {settings?.logo ? (
                        <img src={urlFor(settings.logo).width(180).url()} alt={settings.siteName || "Company logo"} className="h-9 w-auto" />
                    ) : (
                        settings?.siteName || "Data4Life"
                    )}
                </Link>
                <nav className="flex flex-wrap items-center gap-5 text-sm font-medium text-slate-700">
                    <Link href="/en/about" className="hover:text-teal-700">About</Link>
                    {product && (
                        <Link href={`/en/solutions/${product.slug}`}>
                            {product.name}
                        </Link>
                    )}
                    <Link href="/en/careers" className="hover:text-teal-700">Careers</Link>
                </nav>
            </div>
        </header>
    );
}
