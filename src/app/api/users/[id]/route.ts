import { NextResponse } from "next/server";
import {
  getCurrentUser,
  getSessionCookieOptions,
  SESSION_COOKIE_NAME,
} from "@/lib/auth";
import { deleteUserById } from "@/lib/userStore";

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await context.params;
  if (!id) {
    return NextResponse.json({ error: "User ID is required." }, { status: 400 });
  }

  const deleted = await deleteUserById(id);
  if (!deleted) {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }

  const isSelf = currentUser.id === id;
  const res = NextResponse.json({ ok: true, deletedSelf: isSelf }, { status: 200 });
  if (isSelf) {
    res.cookies.set(SESSION_COOKIE_NAME, "", getSessionCookieOptions(0));
  }
  return res;
}
