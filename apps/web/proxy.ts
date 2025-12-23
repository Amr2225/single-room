import { NextRequest, NextResponse } from "next/server"
import { getSessionToken } from "./lib/get-session";

export default async function proxy(req: NextRequest) {
    const { nextUrl } = req

    // Skip API routes - let them pass through without middleware processing
    if (nextUrl.pathname.startsWith('/api')) {
        return NextResponse.next();
    }

    // const headers = new Headers(req.headers);
    const sessionToken = await getSessionToken()
    const isLoggedIn = !!sessionToken

    const isProtectedRoute = nextUrl.pathname.startsWith('/dashboard')
    const authRoute = nextUrl.pathname.startsWith('/login')
    // const LOGIN_ROUTE = "/login"

    if (isProtectedRoute && !isLoggedIn) return NextResponse.redirect(new URL("/", nextUrl.origin))
    if (authRoute && isLoggedIn) return NextResponse.redirect(new URL('/dashboard', nextUrl.origin))

    return;
}

export const config = {
    matcher: [
        // Skip Next.js internals, static files, and API routes
        '/((?!_next|api|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    ],
}