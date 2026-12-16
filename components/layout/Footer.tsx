type Props = {
    settings: {
        siteName?: string;
        aboutText?: string;
    } | null;
};

export default function Footer({ settings }: Props) {
    return (
        <footer className="bg-slate-950 px-6 py-12 text-white">
            <div className="mx-auto max-w-6xl">
                <h2 className="text-xl font-bold">{settings?.siteName || "Data4Life"}</h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">{settings?.aboutText}</p>
                <p className="mt-8 border-t border-slate-800 pt-6 text-xs text-slate-500">Independent case study demonstration. Not an official Data4Life website.</p>
            </div>
        </footer>
    );
}