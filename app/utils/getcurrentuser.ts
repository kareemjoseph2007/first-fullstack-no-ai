"use server"

import { jwtVerify } from "jose";
import { cookies } from "next/headers";

export default async function getCurrentUser(): Promise<{ userId: number } | null> {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    if (!token) return null;

    try {
        const secret = new TextEncoder().encode(process.env.JWT_SECRET);
        const { payload } = await jwtVerify(token, secret) as { payload: { userId?: unknown } };
        const userId = typeof payload.userId === "number"
            ? payload.userId
            : typeof payload.userId === "string"
                ? Number(payload.userId)
                : NaN;

        if (!Number.isInteger(userId)) {
            return null;
        }

        return { userId };
    } catch (error) {
        console.error("Error verifying token:", error);
        return null;
    }
}