import { NextRequest, NextResponse } from "next/server"
import { getSessionToken } from "./lib/get-session";

export default async function middleware(req: NextRequest) {
    const { nextUrl } = req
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
        // Skip Next.js internals and all static files, unless found in search params
        '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
        // Always run for API routes
        '/(api|trpc)(.*)',
    ],
}