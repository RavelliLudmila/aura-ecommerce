import { NextURL } from 'next/dist/server/web/next-url';
import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
    const { pathname, origin } = request.nextUrl;

    if ((pathname === '/Dashboard' || pathname === '/Cart') && !request.cookies.get('userSession')) {
        const loginURL = new NextURL('/Login', origin);
        return NextResponse.redirect(loginURL);
    } else {
        return NextResponse.next();
    }
}
