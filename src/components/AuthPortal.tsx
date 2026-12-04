"use client";

import { useState } from "react";
import type { PublicUser } from "@/lib/types";
import { AuthCard } from "./AuthCard";
import { Dashboard } from "./Dashboard";

interface AuthPortalProps {
  initialUser: PublicUser | null;
}

export function AuthPortal({ initialUser }: AuthPortalProps) {
  const [user, setUser] = useState<PublicUser | null>(initialUser);

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-[#131d3b] px-4 py-6 sm:px-6 sm:py-10">
      {user ? (
        <Dashboard currentUser={user} onLoggedOut={() => setUser(null)} />
      ) : (
        <AuthCard onAuthenticated={(authedUser) => setUser(authedUser)} />
      )}
    </main>
  );
}
