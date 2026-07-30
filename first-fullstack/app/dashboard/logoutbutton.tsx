"use client"
import { useTransition } from "react";
import logout from "../utils/logout";

export default function logoutButton() {
    const [isPending, startTransition] = useTransition();
    
    return(<button
        onClick={() =>
          startTransition(() => {
            logout();
          })
        }
        className="mt-4 bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600"
      >
        {isPending ? "Logging out..." : "Logout"}
      </button>)
      }