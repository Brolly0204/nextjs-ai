import { type NextRequest, NextResponse } from "next/server";
export async function GET(request: NextRequest) {
    const query = request.nextUrl.searchParams;
    console.log(query);
  return NextResponse.json({ message: "Hello World" });
}
export async function POST(request: NextRequest) {
    const body = await request.json();
    console.log(body);
  return NextResponse.json({ message: "post success" }, { status: 201 });
}
