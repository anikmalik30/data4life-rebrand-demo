
"use client";

import { useIsPresentationTool } from "next-sanity/hooks";

export function DisableDraftMode() {
    const isPresentationTool = useIsPresentationTool();

    if (isPresentationTool) return null;

    return (
        <a
            href="/api/draft-mode/disable"
            className="fixed bottom-5 right-5 z-50 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-800"
        >
            Exit preview mode
        </a>
    );
}
