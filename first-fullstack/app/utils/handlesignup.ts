"use server";

import { prisma } from "@/app/utils/prisma";
import { hashPassword } from "./password";
import {z} from "zod";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
    
export async function handleSignup(previousState: any, formData: FormData): Promise<{ success: boolean; message: string }> {
    const emailSchema = z.string().email();

    const email1 = formData.get("email");
    const password1 = formData.get("password");

    if (!email1 || !password1) return { success: false, message: "Missing credentials" };

    const email = String(email1);
    const result = emailSchema.safeParse(email);
    if (!result.success) return { success: false, message: "Invalid email format" };
    const pwd1 = String(password1);
    

    const pwd = await hashPassword(pwd1);

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) return { success: false, message: "User already exists" };

    const user = await prisma.user.create({
        data: {
            email,
            pwd,
        },
    });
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
    return { success: true, message: "User created successfully" };
    
}