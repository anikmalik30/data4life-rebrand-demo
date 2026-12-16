
import { NextRequest, NextResponse } from "next/server";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiVersion =
    process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-02-19";

export async function proxy(request: NextRequest) {
    if (!projectId || !dataset) {
        console.error("Sanity redirect configuration is missing.");
        return NextResponse.next();
    }

    const pathname = request.nextUrl.pathname;
    const source = pathname.replace(/\/+$/, "") || "/";
    const sourceWithSlash = source === "/" ? "/" : `${source}/`;

    const url = new URL(
        `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}`,
    );

    url.searchParams.set(
        "query",
        `*[_type == "redirect" && (source == $source || source == $sourceWithSlash)][0]{
      destination,
      permanent
    }`,
    );

    url.searchParams.set("$source", JSON.stringify(source));
    url.searchParams.set(
        "$sourceWithSlash",
        JSON.stringify(sourceWithSlash),
    );

    try {
        const response = await fetch(url, { cache: "no-store" });

        if (!response.ok) {
            console.error("Sanity redirect API error:", response.status);
            return NextResponse.next();
        }

        const { result } = await response.json();

        if (!result?.destination) {
            return NextResponse.next();
        }

        const destination = new URL(result.destination, request.url);

        if (destination.origin !== request.nextUrl.origin) {
            console.error("External redirect destination rejected.");
            return NextResponse.next();
        }

        if (destination.pathname === source) {
            return NextResponse.next();
        }

        return NextResponse.redirect(
            destination,
            result.permanent ? 301 : 302,
        );
    } catch (error) {
        console.error("Redirect lookup failed:", error);
        return NextResponse.next();
    }
}

export const config = {
    matcher: ["/en/:path*"],
};
