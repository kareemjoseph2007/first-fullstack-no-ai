"use server";
import { prisma } from "@/app/utils/prisma";
import jwt from "jsonwebtoken";
import { verifyPassword } from "@/app/utils/password";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";


export async function handlelogin(previousState: any, formData: FormData): Promise<{ success: boolean; message: string }> {
    const username1 = formData.get("Email") ?? formData.get("email");
    const password1 = formData.get("password");

    if (!username1 || !password1) return { success: false, message: "Missing credentials" };

    const email = String(username1);
    const password = String(password1);
  

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user?.pwd) return { success: false, message: "User not found" };

    const isValid = await verifyPassword(password, user.pwd);
    if (!isValid) return{ success: false, message: "Invalid credentials" };
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) return { success: false, message: "Server misconfigured: missing JWT_SECRET" };

    const token = jwt.sign(
        { userId: user.id },
        jwtSecret,
        { expiresIn: '7d' }
      );

    const cookieStore = await cookies();
    (cookieStore as any).set({
      name: 'token',
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 // seconds
    });
    redirect("/dashboard");
    return { success: true, message: "Login successful" };
}