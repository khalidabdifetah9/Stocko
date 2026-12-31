"use client";

import { useState } from "react";
import Button from "@/components/ui/submitButton";

const inputStyle =
  "h-11 w-full rounded-md border border-forest/20 bg-white/50 px-4 font-dmsans text-[15px] outline-none placeholder:text-forest/40 focus:border-forest/60";

type OnboardingFormProps = {
  needsPhone: boolean;
};

const SECTORS = [
  { value: "pharmacy", label: "Pharmacy" },
  { value: "cosmetics", label: "Cosmetics" },
  { value: "minimarket", label: "Minimarket" },
] as const;

export default function OnboardingForm({ needsPhone }: OnboardingFormProps) {
  const [storeName, setStoreName] = useState("");
  const [sector, setSector] = useState("pharmacy");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!storeName.trim()) {
      setError("Please enter your store name.");
      return;
    }

    if (needsPhone && !phone.trim()) {
      setError("Please enter your phone number for SMS alerts.");
      return;
    }

    setIsPending(true);

    try {
      console.log({ storeName, sector, phone: needsPhone ? phone : undefined });
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-5">
      <div className="space-y-1.5">
        <label
          htmlFor="storeName"
          className="mb-1.5 block font-dmsans text-[15px]"
        >
          What should we call your store?
        </label>
        <input
          id="storeName"
          type="text"
          value={storeName}
          onChange={(e) => setStoreName(e.target.value)}
          placeholder="e.g. Selam Pharmacy"
          required
          className={inputStyle}
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="sector"
          className="mb-1.5 block font-dmsans text-[15px]"
        >
          What sector is your store?
        </label>
        <select
          id="sector"
          value={sector}
          onChange={(e) => setSector(e.target.value)}
          className={`${inputStyle} h-12 appearance-none`}
        >
          {SECTORS.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      {needsPhone && (
        <div className="space-y-1.5">
          <label
            htmlFor="phone"
            className="mb-1.5 block font-dmsans text-[15px]"
          >
            Phone number
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+251 9XX XXX XXX"
            required
            className={inputStyle}
          />
          <p className="text-xs text-neutral-500">
            Used for SMS stock and expiry notifications.
          </p>
        </div>
      )}

      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
      <Button
        loading={isPending}
        label={"Continue to Dashboard"}
        LoadingLable={"Creating store..."}
      />
    </form>
  );
}
