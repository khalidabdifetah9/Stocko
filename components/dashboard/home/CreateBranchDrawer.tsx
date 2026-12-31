"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/submitButton";

const LOCATION_OPTIONS = [
  "Addis Ababa — Bole",
  "Addis Ababa — Piassa",
  "Addis Ababa — CMC",
  "Addis Ababa — Megenagna",
  "Adama",
  "Bahir Dar",
  "Hawassa",
  "Dire Dawa",
  "Mekelle",
  "Jijiga",
] as const;

const fieldClass =
  "h-11 w-full rounded-md border border-[#0B1D0B]/15 bg-[#FEF4EC]/70 px-3.5 font-dmsans text-[15px] text-[#0B1D0B] outline-none placeholder:text-[#0B1D0B]/40 focus:border-[#0B1D0B]/50";

interface CreateBranchDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CreateBranchDrawer({
  open,
  onClose,
}: CreateBranchDrawerProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [locationPreset, setLocationPreset] = useState<string>(
    LOCATION_OPTIONS[0],
  );
  const [customLocation, setCustomLocation] = useState("");
  const [useCustomLocation, setUseCustomLocation] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const resolvedAddress = useCustomLocation
    ? customLocation.trim()
    : locationPreset.trim();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();

    if (trimmedName.length < 2) {
      setError("Enter a branch name (at least 2 characters).");
      return;
    }
    if (!resolvedAddress) {
      setError("Choose or enter a location for this branch.");
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/branches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmedName, address: resolvedAddress }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.error ?? "Failed to add branch.");
      }

      setName("");
      setCustomLocation("");
      setUseCustomLocation(false);
      router.refresh();
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not add branch. Try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-branch-title"
    >
      <button
        type="button"
        aria-label="Close drawer"
        onClick={onClose}
        className="fixed inset-0 cursor-default bg-[#0B1D0B]/25 backdrop-blur-[1px]"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#0B1D0B]/10 bg-[#FEF4EC] p-6 text-[#0B1D0B] sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#0B1D0B]/10 pb-5">
          <div>
            <p className="font-dmsans text-xs tracking-wider text-[#0B1D0B]/55 uppercase">
              Branches
            </p>
            <h2
              id="create-branch-title"
              className="mt-1 font-grotesk text-2xl leading-tight"
            >
              Add a branch
            </h2>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-7 flex flex-1 flex-col justify-between"
        >
          <div className="space-y-6">
            <div>
              <label
                htmlFor="branch-name"
                className="mb-2 block font-dmsans text-sm font-medium"
              >
                Branch name
              </label>
              <input
                id="branch-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Bole Medhanialem Pharmacy"
                className={fieldClass}
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <label
                  htmlFor={
                    useCustomLocation ? "branch-address" : "branch-location"
                  }
                  className="font-dmsans text-sm font-medium"
                >
                  Location
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setUseCustomLocation((prev) => !prev);
                    setError(null);
                  }}
                  className="font-dmsans text-xs text-[#0B1D0B]/70 underline underline-offset-4 hover:text-[#0B1D0B]"
                >
                  {useCustomLocation
                    ? "Use preset list"
                    : "Type custom address"}
                </button>
              </div>

              {useCustomLocation ? (
                <input
                  id="branch-address"
                  name="address"
                  type="text"
                  required
                  value={customLocation}
                  onChange={(e) => setCustomLocation(e.target.value)}
                  placeholder="Sub-city, kebele, or landmark"
                  className={fieldClass}
                />
              ) : (
                <div className="relative">
                  <select
                    id="branch-location"
                    name="address"
                    value={locationPreset}
                    onChange={(e) => setLocationPreset(e.target.value)}
                    className={`${fieldClass} appearance-none pr-10`}
                  >
                    {LOCATION_OPTIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-xs text-[#0B1D0B]/60">
                    ▾
                  </span>
                </div>
              )}
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-md bg-red-700/10 px-3 py-2 font-dmsans text-sm text-red-800"
              >
                {error}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 border-t border-[#0B1D0B]/10 pt-5">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="h-11 rounded-md cursor-pointer bg-[#E6E8DC] px-4 font-dmsans text-sm font-medium text-[#0B1D0B]"
            >
              Cancel
            </button>
            <div className="flex-1">
              <Button
                loading={loading}
                label="Add Branch"
                LoadingLable="Adding..."
              />
            </div>
          </div>
        </form>
      </aside>
    </div>
  );
}
