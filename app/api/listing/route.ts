import { NextRequest, NextResponse } from "next/server";

const GARAGE_API = "https://garage-backend.onrender.com/listings";

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "Missing id parameter" }, { status: 400 });
  }

  const uuidPattern =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuidPattern.test(id)) {
    return NextResponse.json(
      { error: "Invalid listing ID format" },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(`${GARAGE_API}/${id}`, {
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Listing not found" },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch listing data" },
      { status: 500 }
    );
  }
}
