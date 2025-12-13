import { NextRequest, NextResponse } from 'next/server'

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export async function proxy(request: NextRequest) {
  console.log('proxy 匹配', request.url)
  const response = NextResponse.next()
  Object.entries(corsHeaders).forEach(([key, value]) => {
    response.headers.set(key, value)
  })
  return response
}

export const config = {
  matcher: [
    '/api/:path*',
    // {
    //     source: '/home/:path*',
    //     has: [
    //         {
    //             type: 'cookie',
    //             key: 'token',
    //             value: '123456'
    //         }
    //     ]
    // }
  ]
}
