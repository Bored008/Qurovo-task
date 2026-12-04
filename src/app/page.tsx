import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";
import { AuthPortal } from "@/components/AuthPortal";

async function AuthSessionGate() {
  const initialUser = await getCurrentUser();
  return <AuthPortal initialUser={initialUser} />;
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen w-full items-center justify-center bg-[#131d3b] px-4 py-6">
          <div className="h-[590px] w-full max-w-[1060px] animate-pulse rounded-[28px] bg-[#26334d]" />
        </main>
      }
    >
      <AuthSessionGate />
    </Suspense>
  );
}
