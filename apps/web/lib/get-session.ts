"use server";
import { IUser } from "@repo/shared-types";
import { cookies } from "next/headers";
import { verify } from "jsonwebtoken";

export async function getSessionToken(): Promise<IUser | boolean | undefined> {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get("__Secure-token")?.value;

    if (!sessionToken) {
        return false;
    }

    try {
        const userData = verify(sessionToken, process.env.JWT_SECRET as string) as IUser;
        console.log("decoded", userData);
        return userData;
    } catch (error) {
        console.log("Invalid session", error);
        cookieStore.delete("__Secure-token");
        return false;
    }
}
