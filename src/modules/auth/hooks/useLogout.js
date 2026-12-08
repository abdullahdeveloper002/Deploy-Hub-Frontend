"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

// Shared by the account menu and the search menu's "Log Out" command.
export function useLogout() {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function logout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      router.replace("/login");
      router.refresh();
    }
  }

  return { logout, loggingOut };
}
