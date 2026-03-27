import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const HARVARD_API_KEY = process.env.HARVARD_API_KEY;

export async function GET(request: Request): Promise<NextResponse> {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query");

  if (!HARVARD_API_KEY) {
    return NextResponse.json(
      { error: "Missing HARVARD_API_KEY in .env.local" },
      { status: 500 }
    );
  }

  if (!query || query.trim() === "") {
    return NextResponse.json(
      { error: "No search query provided" },
      { status: 400 }
    );
  }

  const cleanedQuery = query.trim();

  const url =
    `https://api.harvardartmuseums.org/object` +
    `?apikey=${HARVARD_API_KEY}` +
    `&keyword=${encodeURIComponent(cleanedQuery)}` +
    `&size=12` +
    `&hasimage=1` +
    `&fields=id,title,dated,primaryimageurl,people,culture`;

  try {
    const res = await fetch(url);

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch data from Harvard Art Museums API" },
        { status: res.status }
      );
    }

    const data = await res.json();

    return NextResponse.json({
      records: data.records || [],
    });
  } catch {
    return NextResponse.json(
      { error: "Unexpected server error" },
      { status: 500 }
    );
  }
}