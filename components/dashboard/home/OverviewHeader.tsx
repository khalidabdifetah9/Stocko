"use client";

import Image from "next/image";
import { useState } from "react";
import CreateBranchDrawer from "./CreateBranchDrawer";

interface OverviewHeaderProps {
  userName?: string;
  userAvatarUrl?: string;
  branches?: string[];
  selectedBranch?: string;
  onSelectBranch?: (branch: string) => void;
  onCreateBranch?: () => void;
}

export default function OverviewHeader({
  userName = "",
  userAvatarUrl,
  branches = [],
  selectedBranch = "",
  onSelectBranch,
  onCreateBranch,
}: OverviewHeaderProps) {
  const [branch, setBranch] = useState(selectedBranch);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleChange = (value: string) => {
    setBranch(value);
    onSelectBranch?.(value);
  };

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex items-center gap-2.5 rounded-full bg-[#E6E8DC] py-1.5 pr-4 pl-1 text-sm font-medium hover:bg-[#ECEEE3]"
          >
            {userAvatarUrl ? (
              <Image
                src={userAvatarUrl}
                alt={userName || "User avatar"}
                width={32}
                height={32}
                className="h-9 w-9 rounded-full object-cover"
              />
            ) : (
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1D0B]/10 text-xs font-semibold">
                {userName ? userName.charAt(0).toUpperCase() : "—"}
              </span>
            )}
            <span>{userName || "Account"}</span>
            <Image
              src="/dashboard/arrow-down.svg"
              alt=""
              width={14}
              height={14}
            />
          </button>

          <button
            type="button"
            aria-label="Notifications"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E6E8DC] hover:bg-[#ECEEE3]"
          >
            <Image
              src="/dashboard/bell.svg"
              alt="Notifications"
              width={18}
              height={18}
            />
          </button>
        </div>

        <div className="relative">
          <select
            value={branch}
            onChange={(e) => handleChange(e.target.value)}
            className="appearance-none rounded-full bg-[#E6E8DC] py-3 pr-9 pl-5 text-sm font-medium outline-none hover:bg-[#ECEEE3]"
          >
            <option value="">Select Your Branch</option>
            {branches.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          <Image
            src="/dashboard/arrow-down.svg"
            alt=""
            width={14}
            height={14}
            className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2"
          />
        </div>

        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#A7E68F] px-5 py-3 text-sm font-medium text-[#0B1D0B] hover:opacity-90"
        >
          <span>Create a Branch</span>
          <Image src="/dashboard/plus.svg" alt="" width={14} height={14} />
        </button>
      </header>
      <CreateBranchDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  );
}
