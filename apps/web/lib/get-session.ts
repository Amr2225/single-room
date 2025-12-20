"use server";
import { cookies } from "next/headers";

export async function getSessionToken(): Promise<string | undefined> {
    const cookieStore = await cookies();
    const session = cookieStore.get("__Secure-token")?.value;

    return session;
}