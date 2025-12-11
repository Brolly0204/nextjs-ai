import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
export async function GET(request: NextRequest) {
  const cookieStore = await cookies()
  const token = cookieStore.get('token')
  if (token?.value === '123456') {
    return NextResponse.json({ code: 1, message: 'token exist' }, { status: 200 })
  }
  return NextResponse.json({ code: 0, message: 'token not exist' }, { status: 400 })
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  if (body.username === 'admin' && body.password === '123456') {
    const cookieStore = await cookies()
    cookieStore.set('token', '123456', {
      maxAge: 60 * 60 * 24 * 7,
      httpOnly: true,
    })
    return NextResponse.json(
      { code: 1, message: 'login success' },
      { status: 200 }
    )
  }
  return NextResponse.json({ code: 0, message: "login failed" }, { status: 400 });
}
