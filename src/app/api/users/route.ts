import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { listUsers } from "@/lib/userStore";

export async function GET() {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const users = await listUsers();
  return NextResponse.json({ users }, { status: 200 });
}
