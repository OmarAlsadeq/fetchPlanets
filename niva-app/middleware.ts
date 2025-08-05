// middleware.ts
import { getToken } from 'next-auth/jwt';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  //console.log('middleware token: ', token);

  const url = req.nextUrl;

  // 🔒 Redirect unauthenticated users from dashboard routes
  if (!token) {
    if (url.pathname.startsWith('/dashboard')) {
      return NextResponse.redirect(new URL('/', req.url));
    }
    return NextResponse.next();
  }

  const role = token.role;

  // 🔁 Redirect admin users away from client dashboard
  if (url.pathname === '/dashboard/client' && role === 'admin') {
    return NextResponse.redirect(new URL('/dashboard/admin', req.url));
  }

  // 🔁 Redirect client users away from admin dashboard
  if (url.pathname === '/dashboard/admin' && role === 'client') {
    return NextResponse.redirect(new URL('/dashboard/client', req.url));
  }

  // 🚫 Redirect any user without a valid role
  if (
    (url.pathname.startsWith('/dashboard/admin') && role !== 'admin') ||
    (url.pathname.startsWith('/dashboard/client') && role !== 'client')
  ) {
    return NextResponse.redirect(new URL('/', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};
