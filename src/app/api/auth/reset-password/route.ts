import { NextResponse } from "next/server";
import { hashPassword } from "@/lib/auth";
import { updateUserPassword } from "@/lib/userStore";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: { email?: unknown; newPassword?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (newPassword.length < 6) {
    return NextResponse.json(
      { error: "New password must be at least 6 characters long." },
      { status: 400 },
    );
  }

  const updated = await updateUserPassword(email, hashPassword(newPassword));
  if (!updated) {
    return NextResponse.json(
      { error: "No account found with that email address." },
      { status: 404 },
    );
  }

  return NextResponse.json({ ok: true, message: "Password updated successfully." }, { status: 200 });
}
