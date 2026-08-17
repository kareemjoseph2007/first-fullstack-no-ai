"use client";

import { useActionState } from "react";
import { handleSignup } from "../utils/handlesignup";

export default function signup (){
    const [state, action] = useActionState(handleSignup, undefined);
    
    
    return ( <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
                <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
                    <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
                        Sign Up Page
                    </h1>
                    {state?.success === false && (
                        <div className="mt-4 p-2 rounded-md bg-red-500 text-white" >
                            {state.message}
                        </div>
                    )}
                    <form action={action}  className="flex flex-col gap-4 w-full max-w-xs">
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                        type="submit"
                        className="mt-4 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600"
                    >
                        Sign Up
                    </button>
                    </form>
                </main>
            </div>
        );
}