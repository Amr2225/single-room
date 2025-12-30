"use server";
import { IUser } from "@repo/shared-types";
import { cookies } from "next/headers";
import { verify } from "jsonwebtoken";
import { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";

type SessionStatus = "authenticated" | "expired" | null;
type SessionToken = IUser | boolean | undefined;
type SessionResponse = {
    status: SessionStatus;
    token: SessionToken | null;
}

export async function getSessionToken(): Promise<SessionResponse> {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get("singleRoomAccessToken")?.value;

    if (!sessionToken) {
        console.log("SESION TOKEN EXPIRED, REFRESHING...");
        return await refreshSessionToken();
    }

    try {
        const userData = verify(sessionToken, process.env.ACCESS_TOKEN_SECRET as string) as IUser;
        console.log("decoded", userData);
        return { status: "authenticated", token: userData };
        // return userData;
    } catch (error) {
        console.log("Invalid session", error);
        const status = await checkSessionExpiration();
        return { status, token: null };
        // return false;
    }
}

export async function refreshSessionToken(): Promise<SessionResponse> {
    const cookieStore = await cookies();
    const refreshToken = await getRefreshToken();

    if (!refreshToken) {
        const status = await checkSessionExpiration();
        return { status, token: null };
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/v1/auth/refresh`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${refreshToken}`,
        },
        body: JSON.stringify({}),
    });

    if (!response.ok) {
        console.log("REFRESH TOKEN RESPONSE NOT OK", response.headers.getSetCookie());
        const status = await checkSessionExpiration();
        return { status, token: null };
    }

    const setCookieHeaders = response.headers.getSetCookie();
    console.log("SET COOKIE HEADERS", setCookieHeaders);
    if (setCookieHeaders) {
        for (const cookieHeader of setCookieHeaders) {
            const parts = cookieHeader.split("; ");
            const cookiePart = parts[0];
            if (!cookiePart) continue;

            const [name, value] = cookiePart.split("=");

            if (!name || !value) continue;

            let expires: Date | undefined;
            for (const attr of parts.slice(1)) {
                const lowerAttr = attr.toLowerCase();
                if (lowerAttr.startsWith("expires=")) {
                    const expiresValue = attr.split("=")[1];
                    if (expiresValue) expires = new Date(expiresValue);
                }
            }

            console.log("cookie name", name, value);
            cookieStore.set(name, value, {
                httpOnly: true,
                // secure: process.env.NODE_ENV === "production",
                secure: true,
                sameSite: "lax",
                path: "/",
                ...(expires && { expires }),
            });
        }
    }

    return { status: "authenticated", token: true };
}


async function getRefreshToken(): Promise<string | boolean | undefined> {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get("singleRoomRefreshToken")?.value;

    return refreshToken ?? false;
}

async function checkSessionExpiration(): Promise<SessionStatus> {
    const cookieStore = await cookies();
    const loggedInAt = cookieStore.get("SingleRoomLoggedInAt")?.value;

    if (loggedInAt) return "expired";
    else return null;
}

export async function deleteSessionToken(): Promise<void> {
    const cookieStore = await cookies();

    cookieStore.delete("singleRoomAccessToken");
    cookieStore.delete("singleRoomRefreshToken");
    cookieStore.delete("SingleRoomLoggedInAt");
}
