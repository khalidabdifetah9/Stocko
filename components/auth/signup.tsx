"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { authClient } from "@/utils/auth-client";
import { SignupFields, SignupSteps } from "@/lib/signup";
import GoogleIcon from "./GoogleIcon";
import Button from "../ui/submitButton";

const accent = "var(--color-accent, #A9E78F)";
const light = `color-mix(in srgb, ${accent} 60%, white)`;
const pale = `color-mix(in srgb, ${accent} 30%, white)`;
const gradient = `linear-gradient(135deg, ${light}, ${accent}, ${pale}, ${accent}, ${light})`;

const inputStyle =
  "w-full rounded-md border border-forest/20 bg-white/50 px-4 font-dmsans text-[15px] outline-none placeholder:text-forest/40 focus:border-forest/60";

const HandleGoogleSingin = async () => {
  await authClient.signIn.social({
    provider: "google",
    callbackURL: "/dashboard",
  });
};

const SignUpPage = () => {
  const reduceMotion = useReducedMotion();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const route = useRouter();

  const HandleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const data = new FormData(e.currentTarget);
    setLoading(true);
    setError("");
    try {
      const { error } = await authClient.signUp.email({
        name: String(data.get("name")).trim(),
        email: String(data.get("email")).trim(),
        password: String(data.get("password")).trim(),
        ...{
          phone: String(data.get("phone")).trim(),
          gender: String(data.get("gender")).trim(),
        },
      });
      if (error) {
        setError(error.message || "Invalid data please check your info");
        return;
      }
      route.replace("/dashboard");
    } catch {
      setError("Something Went Wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen bg-[#FEF4EC] text-forest lg:grid-cols-[1fr_1.1fr]">
      <div className="flex p-2.5">
        <motion.div
          className="flex flex-1 flex-col justify-between gap-16 rounded-4xl px-6 py-10 md:px-15 lg:pt-16 lg:pb-29"
          style={{ backgroundImage: gradient, backgroundSize: "300% 300%" }}
          animate={
            reduceMotion
              ? {}
              : { backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }
          }
          transition={{ duration: 20, ease: "easeInOut", repeat: Infinity }}
        >
          <div className="relative">
            <Link className="underline font-dmsans text-xl" href={"/"}>
              Back To Home
            </Link>
          </div>

          <div>
            <span className="inline-flex h-12 items-center rounded-full bg-[#FEF4EC]/60 px-7 font-dmsans">
              Join Us Today
            </span>
            <h1 className="font-grotesk text-3xl mt-4">
              Create you account here
            </h1>
            <p className="font-dmsans text-[15px] opacity-75 mt-1">
              A couple of steps to get your started and everything is on the way
            </p>

            <div className="mt-20 grid gap-4 sm:grid-cols-3">
              {SignupSteps.map((step) => (
                <div
                  key={step.id}
                  className={`flex h-28 flex-col justify-between rounded-2xl p-4 sm:h-38 ${
                    step.id === 1 ? "bg-[#FEF4EC]" : "bg-[#FEF4EC]/30"
                  }`}
                >
                  <span
                    className={`flex size-8 items-center justify-center rounded-full font-dmsans text-sm ${
                      step.id === 1 ? "bg-accent" : "bg-accent/40"
                    }`}
                  >
                    {step.id}
                  </span>
                  <p className="font-dmsans text-[15px] max-w-26">
                    {step.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="flex justify-center px-4 py-12 lg:px-10 lg:pt-23">
        <div className="w-full max-w-116">
          <div className="flex flex-col items-center gap-4">
            <h2 className="font-grotesk text-[32px] leading-[1.2]">
              Create you account
            </h2>
            <p className="font-dmsans text-[15px]">
              <span className="opacity-75">Already have an account? </span>
              <Link href="/signin" className="underline">
                sign In
              </Link>
            </p>

            <button
              type="button"
              onClick={HandleGoogleSingin}
              className="flex h-11 cursor-pointer w-full max-w-77 items-center justify-center gap-2 rounded-md bg-white/60 font-dmsans text-[15px]"
            >
              <GoogleIcon />
              Sign up with Google
            </button>

            <div className="flex w-full max-w-77 items-center gap-3 font-dmsans text-xs opacity-50">
              <span className="h-px flex-1 bg-forest/40" />
              or with email
              <span className="h-px flex-1 bg-forest/40" />
            </div>

            
          </div>

          <form className="mt-5 flex flex-col gap-7" onSubmit={HandleSignUp}>
            {error && (
              <p role="alert" className="font-dmsans text-[12px] text-red-500/90">
                {error}
              </p>
            )}
            {SignupFields.map((field) => (
              <div key={field.id}>
                <label
                  htmlFor={field.id}
                  className="mb-1.5 block font-dmsans text-[15px]"
                >
                  {field.label}
                </label>
                <input
                  id={field.id}
                  name={field.id}
                  type={field.type}
                  placeholder={field.placeholder}
                  autoComplete={field.autoComplete}
                  required
                  className={`${inputStyle} h-11`}
                />
              </div>
            ))}

            <div>
              <label
                htmlFor="gender"
                className="mb-1.5 block font-dmsans text-[15px]"
              >
                Gender
              </label>
              <div className="relative w-64">
                <select
                  id="gender"
                  name="gender"
                  defaultValue=""
                  required
                  className={`${inputStyle} h-12 appearance-none`}
                >
                  <option value="" disabled>
                    Choose Gender
                  </option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                </select>
                <svg
                  viewBox="0 0 24 24"
                  className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </div>

            <Button
              loading={loading}
              label={"Create an account"}
              LoadingLable={"Create Account..."}
            />
          </form>

          <p className="mt-4 text-center font-dmsans text-[13px] opacity-75">
            By signing up you agree to our{" "}
            <Link href="/terms" className="underline">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
};

export default SignUpPage;
