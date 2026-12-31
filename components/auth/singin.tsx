"use client";
import React, { useState } from "react";
import Link from "next/link";
import GoogleIcon from "../ui/GoogleIcon";
import { authClient } from "@/utils/auth-client";
import { useRouter } from "next/navigation";
import Button from "../ui/submitButton";

const inputStyle =
  "h-11 w-full rounded-md border border-forest/20 bg-white/50 px-4 font-dmsans text-[15px] outline-none placeholder:text-forest/40 focus:border-forest/60";

const SignInPage = () => {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const route = useRouter();
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formdata = new FormData(e.currentTarget);
    const email = String(formdata.get("email") ?? "").trim();
    const password = String(formdata.get("password") ?? "");

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const { error } = await authClient.signIn.email({
        email: email,
        password: password,
      });
      if (error) {
        setError(error.message || "Incorrect email or password.");
        return;
      }
      route.replace("/callback");
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/callback",
    });
  };

  return (
    <main className="min-h-screen  relative bg-[#FEF4EC] pt-[3vh] lg:pt-[12vh] text-forest">
      <Link
        href={"/"}
        className="underline left-3 lg:left-17 lg:top-10 absolute font-dmsans lg:text-xl text-sm text-forest"
      >
        Back To Home
      </Link>
      <div className="flex items-center justify-center py-20 px-4 lg:py-12 lg:px-10">
        <div className="w-full max-w-116">
          <div className="flex flex-col items-center gap-4">
            <h1 className="font-grotesk text-[32px] leading-[1.2]">Sign in</h1>
            <p className="font-dmsans text-[15px]">
              <span className="opacity-75">New to Stocko? </span>
              <Link href="/register" className="underline">
                Create an account
              </Link>
            </p>

            <button
              type="button"
              onClick={handleGoogle}
              className="flex h-12 w-full max-w-77 items-center cursor-pointer justify-center gap-2 rounded-md bg-white/80 font-dmsans text-[15px]"
            >
              <GoogleIcon />
              Sign in with Google
            </button>

            <div className="flex w-full max-w-77 items-center gap-3 font-dmsans text-xs opacity-50">
              <span className="h-px flex-1 bg-forest/40" />
              or with email
              <span className="h-px flex-1 bg-forest/40" />
            </div>
          </div>

          <form className="mt-5 flex flex-col gap-7" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block font-dmsans text-[15px]"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
                className={inputStyle}
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-baseline justify-between">
                <label htmlFor="password" className="font-dmsans text-[15px]">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="font-dmsans text-sm underline"
                >
                  Forgot password?
                </Link>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="Your password"
                className={inputStyle}
              />
            </div>

            {error && (
              <p role="alert" className="font-dmsans text-[15px] text-red-700">
                {error}
              </p>
            )}

            <Button
              loading={loading}
              label={"Sign In"}
              LoadingLable={"Signing in"}
            />
          </form>
        </div>
      </div>
    </main>
  );
};

export default SignInPage;
