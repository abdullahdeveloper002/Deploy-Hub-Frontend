"use client";

import { useEffect } from "react";
import { useAccount } from "@/modules/account/lib/account";
import { startSync } from "@/modules/account/lib/sync";

// Draws nothing. While someone is logged in, it keeps their progress on the account.
export default function ProgressSync() {
  const { status, user } = useAccount();
  const userId = status === "in" ? user.id : null;

  useEffect(() => (userId ? startSync(userId) : undefined), [userId]);

  return null;
}
