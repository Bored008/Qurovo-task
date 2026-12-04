"use client";

import { useState } from "react";
import { Eye, User } from "lucide-react";
import type { AuthMode, PublicUser } from "@/lib/types";

interface AuthCardProps {
  onAuthenticated: (user: PublicUser) => void;
}

export function AuthCard({ onAuthenticated }: AuthCardProps) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  function switchMode(next: AuthMode) {
    setMode(next);
    setError(null);
    setNotice(null);
    setShowPassword(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setLoading(true);

    try {
      if (mode === "forgot") {
        const res = await fetch("/api/auth/reset-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, newPassword }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Unable to reset password.");
          return;
        }
        setNotice("Password updated. You can now sign in with your new password.");
        setNewPassword("");
        setMode("login");
        return;
      }

      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/signup";
      const payload =
        mode === "login" ? { email, password } : { name, email, password };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Authentication failed.");
        return;
      }

      onAuthenticated(data.user as PublicUser);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-[1060px] rounded-[28px] bg-[#26334d] p-[5px] shadow-[0_28px_80px_rgba(6,11,26,0.65)]">
      <div className="grid grid-cols-1 md:grid-cols-12 overflow-hidden rounded-[23px]">
        {/* Left Healthcare Brand Panel */}
        <div className="relative md:col-span-7 bg-[#0d243d] flex flex-col justify-start gap-9 px-8 py-9 sm:px-12 sm:pt-10 sm:pb-12 min-h-[340px] md:min-h-[590px] overflow-hidden">
          <img
            src="/assets/healthcare-hero.png"
            alt="Modern hospital and healthcare AI specialist"
            className="absolute h-[106.15%] left-[-0.71%] max-w-none top-[-0.77%] w-[180.92%] pointer-events-none select-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#0d243d]/90 via-[#0d243d]/55 to-[#0d243d]/15 md:from-[#0d243d]/80 md:via-[#0d243d]/30 md:to-transparent pointer-events-none"
          />

          <p className="relative z-10 text-[36px] sm:text-[40px] font-bold leading-none tracking-tight text-[#f7f8ff]">
            ABC
          </p>

          <div className="relative z-10 flex flex-col gap-5 max-w-[440px]">
            <div className="h-[6px] w-[52px] rounded-full bg-[#9957ff]" />
            <div className="flex flex-col gap-3">
              <h1 className="text-[32px] sm:text-[38px] font-bold leading-[1.08] tracking-tight text-[#f7f8ff]">
                <span className="block">Build the future</span>
                <span>of healthcare </span>
                <span className="text-[#a45bff]">with AI.</span>
              </h1>
              <p className="text-[15px] sm:text-[17px] font-normal leading-[1.45] text-[#d2defa]">
                Smart, accessible, and personalized{" "}
                <br />
                healthcare for everyone.
              </p>
            </div>
          </div>
        </div>

        {/* Right Sign-in / Signup Panel */}
        <div className="md:col-span-5 bg-[#f6f5fc] flex flex-col justify-center gap-6 px-7 py-9 sm:px-10 sm:py-11">
          <div className="flex flex-col gap-1">
            <h2 className="text-[30px] sm:text-[34px] font-bold leading-[1.15] tracking-tight text-[#101626]">
              Welcome to ABC
            </h2>
            <p className="text-[14px] sm:text-[15px] font-normal leading-[1.4] text-[#626985]">
              {mode === "forgot"
                ? "Enter your email to set a new password."
                : "Sign in to your account or create a new one."}
            </p>
          </div>

          {/* Segmented Auth Tabs */}
          {mode !== "forgot" && (
            <div
              role="tablist"
              aria-label="Authentication mode"
              className="flex h-[44px] w-full items-center rounded-[11px] border-[2px] border-[#e5e5ee] p-[3px]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === "login"}
                onClick={() => switchMode("login")}
                className={`flex flex-1 h-full items-center justify-center gap-2 rounded-[8px] text-[14px] font-medium transition-all cursor-pointer ${
                  mode === "login"
                    ? "bg-[#0e1525] text-white shadow-sm"
                    : "text-[#151923] hover:bg-[#eceaf6]"
                }`}
              >
                <img
                  src="/assets/icon-login.svg"
                  alt=""
                  className={`h-[17px] w-[17px] ${
                    mode === "login" ? "" : "brightness-0 opacity-85"
                  }`}
                />
                <span>Login</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "signup"}
                onClick={() => switchMode("signup")}
                className={`flex flex-1 h-full items-center justify-center gap-2 rounded-[8px] text-[14px] font-medium transition-all cursor-pointer ${
                  mode === "signup"
                    ? "bg-[#0e1525] text-white shadow-sm"
                    : "text-[#151923] hover:bg-[#eceaf6]"
                }`}
              >
                <img
                  src="/assets/icon-signup.svg"
                  alt=""
                  className={`h-[17px] w-[17px] ${
                    mode === "signup" ? "brightness-0 invert" : ""
                  }`}
                />
                <span>Signup</span>
              </button>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-[10px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-red-700"
            >
              {error}
            </div>
          )}

          {notice && (
            <div
              role="status"
              className="rounded-[10px] border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-[13px] font-medium text-emerald-700"
            >
              {notice}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {mode === "signup" && (
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="auth-name"
                  className="flex items-center gap-2 text-[14px] font-semibold text-[#161821]"
                >
                  <User className="h-[17px] w-[17px] text-[#161821]" />
                  <span>Full Name</span>
                </label>
                <input
                  id="auth-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-[42px] w-full rounded-[9px] border-[2px] border-[#e5e5ef] bg-transparent px-4 text-[14px] text-[#161821] placeholder:text-[#777d99] focus:border-[#7020f0] focus:bg-white focus:outline-none transition-colors"
                />
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label
                htmlFor="auth-email"
                className="flex items-center gap-2 text-[14px] font-semibold text-[#161821]"
              >
                <img
                  src="/assets/icon-email.svg"
                  alt=""
                  className="h-[17px] w-[17px]"
                />
                <span>Email Address</span>
              </label>
              <input
                id="auth-email"
                type="email"
                required
                autoComplete="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-[42px] w-full rounded-[9px] border-[2px] border-[#e5e5ef] bg-transparent px-4 text-[14px] text-[#161821] placeholder:text-[#777d99] focus:border-[#7020f0] focus:bg-white focus:outline-none transition-colors"
              />
            </div>

            {mode === "forgot" ? (
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="auth-new-password"
                  className="flex items-center gap-2 text-[14px] font-semibold text-[#161821]"
                >
                  <img
                    src="/assets/icon-password.svg"
                    alt=""
                    className="h-[17px] w-[17px]"
                  />
                  <span>New Password</span>
                </label>
                <div className="relative flex items-center">
                  <input
                    id="auth-new-password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    autoComplete="new-password"
                    placeholder="Enter new password (min 6 chars)"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="h-[42px] w-full rounded-[9px] border-[2px] border-[#e5e5ef] bg-transparent pl-4 pr-11 text-[14px] text-[#161821] placeholder:text-[#777d99] focus:border-[#7020f0] focus:bg-white focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 flex items-center justify-center text-[#777d99] hover:text-[#161821] cursor-pointer"
                  >
                    {showPassword ? (
                      <Eye className="h-[18px] w-[18px]" />
                    ) : (
                      <img
                        src="/assets/icon-eye.svg"
                        alt=""
                        className="h-[18px] w-[18px]"
                      />
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="auth-password"
                    className="flex items-center gap-2 text-[14px] font-semibold text-[#161821]"
                  >
                    <img
                      src="/assets/icon-password.svg"
                      alt=""
                      className="h-[17px] w-[17px]"
                    />
                    <span>Password</span>
                  </label>
                  {mode === "login" && (
                    <button
                      type="button"
                      onClick={() => switchMode("forgot")}
                      className="text-[13px] font-semibold text-[#6714ff] hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative flex items-center">
                  <input
                    id="auth-password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={mode === "signup" ? 6 : undefined}
                    autoComplete={
                      mode === "login" ? "current-password" : "new-password"
                    }
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-[42px] w-full rounded-[9px] border-[2px] border-[#e5e5ef] bg-transparent pl-4 pr-11 text-[14px] text-[#161821] placeholder:text-[#777d99] focus:border-[#7020f0] focus:bg-white focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 flex items-center justify-center text-[#777d99] hover:text-[#161821] cursor-pointer"
                  >
                    {showPassword ? (
                      <Eye className="h-[18px] w-[18px]" />
                    ) : (
                      <img
                        src="/assets/icon-eye.svg"
                        alt=""
                        className="h-[18px] w-[18px]"
                      />
                    )}
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-1 flex h-[44px] w-full items-center justify-center gap-2.5 rounded-[11px] bg-gradient-to-r from-[#7020f0] to-[#4908cc] text-[15px] font-medium text-white shadow-md shadow-[#7020f0]/20 hover:from-[#7b31f5] hover:to-[#5614d8] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <img
                src="/assets/icon-login-arrow.svg"
                alt=""
                className="h-[19px] w-[19px]"
              />
              <span>
                {loading
                  ? "Please wait..."
                  : mode === "login"
                    ? "Login"
                    : mode === "signup"
                      ? "Create Account"
                      : "Reset Password"}
              </span>
            </button>
          </form>

          {/* Footer Link */}
          <div className="flex items-center justify-center gap-2 pt-2 text-[13px]">
            {mode === "login" && (
              <>
                <span className="font-medium text-[#151923]">
                  Don&apos;t have an account?
                </span>
                <button
                  type="button"
                  onClick={() => switchMode("signup")}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#6816ff] hover:underline cursor-pointer"
                >
                  <span>Create an account</span>
                  <img
                    src="/assets/icon-arrow-right.svg"
                    alt=""
                    className="h-[15px] w-[15px]"
                  />
                </button>
              </>
            )}
            {mode === "signup" && (
              <>
                <span className="font-medium text-[#151923]">
                  Already have an account?
                </span>
                <button
                  type="button"
                  onClick={() => switchMode("login")}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#6816ff] hover:underline cursor-pointer"
                >
                  <span>Sign in</span>
                  <img
                    src="/assets/icon-arrow-right.svg"
                    alt=""
                    className="h-[15px] w-[15px]"
                  />
                </button>
              </>
            )}
            {mode === "forgot" && (
              <button
                type="button"
                onClick={() => switchMode("login")}
                className="inline-flex items-center gap-1.5 font-semibold text-[#6816ff] hover:underline cursor-pointer"
              >
                <span>Back to Login</span>
                <img
                  src="/assets/icon-arrow-right.svg"
                  alt=""
                  className="h-[15px] w-[15px]"
                />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
