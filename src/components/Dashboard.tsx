"use client";

import { useEffect, useState } from "react";
import { LogOut, ShieldCheck, Trash2, Users } from "lucide-react";
import type { PublicUser } from "@/lib/types";

interface DashboardProps {
  currentUser: PublicUser;
  onLoggedOut: () => void;
}

export function Dashboard({ currentUser, onLoggedOut }: DashboardProps) {
  const [users, setUsers] = useState<PublicUser[]>([currentUser]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function loadUsers() {
      try {
        const res = await fetch("/api/users");
        if (!res.ok) return;
        const data = await res.json();
        if (active && Array.isArray(data.users)) {
          setUsers(data.users);
        }
      } catch {
        if (active) setError("Failed to load registered users.");
      } finally {
        if (active) setLoadingUsers(false);
      }
    }
    loadUsers();
    return () => {
      active = false;
    };
  }, []);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      onLoggedOut();
    } finally {
      setLoggingOut(false);
    }
  }

  async function handleDeleteUser(id: string) {
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch(`/api/users/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to delete user.");
        return;
      }
      if (data.deletedSelf) {
        onLoggedOut();
        return;
      }
      setUsers((prev) => prev.filter((u) => u.id !== id));
      setConfirmDeleteId(null);
    } catch {
      setError("Network error while deleting user.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="w-full max-w-[1060px] rounded-[28px] bg-[#26334d] p-[5px] shadow-[0_28px_80px_rgba(6,11,26,0.65)]">
      <div className="overflow-hidden rounded-[23px] bg-[#f6f5fc]">
        {/* Top Navy Header */}
        <div className="bg-[#0d243d] px-7 py-6 sm:px-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="text-[28px] font-bold tracking-tight text-[#f7f8ff]">
              ABC
            </span>
            <span className="h-6 w-[2px] bg-[#9957ff]/60 hidden sm:inline-block" />
            <div>
              <p className="text-[14px] font-semibold text-[#f7f8ff]">
                Healthcare AI Workspace
              </p>
              <p className="text-[12px] text-[#d2defa]">
                Signed in as {currentUser.name} ({currentUser.email})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-gradient-to-r from-[#7020f0] to-[#4908cc] px-4 py-2.5 text-[14px] font-medium text-white shadow-md shadow-[#7020f0]/20 hover:from-[#7b31f5] hover:to-[#5614d8] transition-all cursor-pointer disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" />
            <span>{loggingOut ? "Logging out..." : "Logout"}</span>
          </button>
        </div>

        {/* User Management Body */}
        <div className="px-7 py-8 sm:px-10 sm:py-9 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Users className="h-5 w-5 text-[#6714ff]" />
              <h2 className="text-[22px] font-bold text-[#101626]">
                Registered Users
              </h2>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#e9e5fb] px-3 py-1 text-[12px] font-semibold text-[#4908cc]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Local JSON Storage · scrypt Hashed</span>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-[10px] border border-red-200 bg-red-50 px-4 py-2.5 text-[13px] font-medium text-red-700"
            >
              {error}
            </div>
          )}

          <div className="overflow-x-auto rounded-[14px] border-[2px] border-[#e5e5ef] bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#e5e5ef] bg-[#f8f7fd] text-[12px] font-semibold uppercase tracking-wider text-[#626985]">
                  <th className="px-5 py-3.5">Name</th>
                  <th className="px-5 py-3.5">Email</th>
                  <th className="px-5 py-3.5">Created</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5ef] text-[14px]">
                {loadingUsers ? (
                  <tr>
                    <td colSpan={4} className="px-5 py-6 text-center text-[#626985]">
                      Loading users...
                    </td>
                  </tr>
                ) : users.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-5 py-6 text-center text-[#626985]">
                      No registered users found.
                    </td>
                  </tr>
                ) : (
                  users.map((user) => {
                    const isSelf = user.id === currentUser.id;
                    const isConfirming = confirmDeleteId === user.id;
                    return (
                      <tr key={user.id} className="hover:bg-[#faf9fe] transition-colors">
                        <td className="px-5 py-3.5 font-semibold text-[#101626]">
                          {user.name}
                          {isSelf && (
                            <span className="ml-2 rounded-full bg-[#0e1525] px-2 py-0.5 text-[11px] font-medium text-white">
                              You
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-3.5 text-[#475569]">{user.email}</td>
                        <td className="px-5 py-3.5 text-[#626985] whitespace-nowrap">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-5 py-3.5 text-right whitespace-nowrap">
                          {isConfirming ? (
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                disabled={busyId === user.id}
                                onClick={() => handleDeleteUser(user.id)}
                                className="rounded-[8px] bg-red-600 px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-red-700 cursor-pointer disabled:opacity-60"
                              >
                                {busyId === user.id ? "Deleting..." : "Confirm Delete"}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="rounded-[8px] border border-[#e5e5ef] bg-white px-3 py-1.5 text-[12px] font-medium text-[#151923] hover:bg-[#f6f5fc] cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(user.id)}
                              className="inline-flex items-center gap-1.5 rounded-[8px] border border-red-200 bg-red-50 px-3 py-1.5 text-[12px] font-semibold text-red-700 hover:bg-red-100 transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>{isSelf ? "Delete My Account" : "Delete User"}</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
