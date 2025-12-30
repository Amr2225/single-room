import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const token = searchParams.get("token");

    if (!token) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    // Set the refresh token cookie first
    const cookieStore = await cookies();
    cookieStore.set("singleRoomRefreshToken", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
    });

    // Call the refresh endpoint with the token in Authorization header
    const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/v1/auth/refresh`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({}),
        credentials: "include",
    });

    if (!response.ok) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    // Extract Set-Cookie headers from the response and set them
    // Cookies are always httpOnly and secure
    const setCookieHeaders = response.headers.getSetCookie();

    if (setCookieHeaders && setCookieHeaders.length > 0) {
        for (const cookieHeader of setCookieHeaders) {
            // Parse the Set-Cookie header - simple approach
            const parts = cookieHeader.split("; ");
            const cookiePart = parts[0];

            if (!cookiePart) continue;

            const [name, value] = cookiePart.split("=");

            if (!name || !value) continue;

            // Extract expires and maxAge if present
            let expires: Date | undefined;
            let maxAge: number | undefined;

            for (const attr of parts.slice(1)) {
                const lowerAttr = attr.toLowerCase();
                if (lowerAttr.startsWith("expires=")) {
                    const expiresValue = attr.split("=")[1];
                    if (expiresValue) {
                        expires = new Date(expiresValue);
                    }
                } else if (lowerAttr.startsWith("max-age=")) {
                    const maxAgeValue = attr.split("=")[1];
                    if (maxAgeValue) {
                        maxAge = parseInt(maxAgeValue, 10);
                    }
                }
            }

            // Set cookie with httpOnly and secure (always true)
            cookieStore.set(name, value, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                path: "/",
                ...(expires && { expires }),
                ...(maxAge && { maxAge }),
            });
        }
    }

    return NextResponse.redirect(new URL("/dashboard", request.url));
}

