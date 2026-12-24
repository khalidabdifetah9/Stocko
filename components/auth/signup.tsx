"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { SignupFields, SignupSteps } from "@/lib/signup";

const accent = "var(--color-accent, #A9E78F)";
const light = `color-mix(in srgb, ${accent} 60%, white)`;
const pale = `color-mix(in srgb, ${accent} 30%, white)`;
const gradient = `linear-gradient(135deg, ${light}, ${accent}, ${pale}, ${accent}, ${light})`;

const inputStyle =
  "w-full rounded-md border border-forest/20 bg-white/50 px-4 font-dmsans text-[15px] outline-none placeholder:text-forest/40 focus:border-forest/60";

const GoogleIcon = () => (
  <svg viewBox="0 0 48 48" className="size-4" aria-hidden="true">
    <path
      fill="#EA4335"
      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
    />
    <path
      fill="#FBBC05"
      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
    />
  </svg>
);

const SignUpPage = () => {
  const reduceMotion = useReducedMotion();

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
              className="flex h-9 w-full max-w-77 items-center justify-center gap-2 rounded-md bg-white/60 font-dmsans text-[15px]"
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

          <form
            className="mt-5 flex flex-col gap-7"
            onSubmit={(event) => event.preventDefault()}
          >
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

            <button
              type="submit"
              className="h-12 w-full rounded-md bg-accent font-dmsans text-[15px]"
            >
              Create account
            </button>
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
