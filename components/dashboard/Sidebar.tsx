"use client";

import { div } from "framer-motion/client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_GROUPS = [
  {
    title: "EXPLORE",
    items: [
      { label: "Home", href: "/dashboard", icon: "/dashboard/home.svg" },
      {
        label: "Add Products",
        href: "/dashboard/add",
        icon: "/dashboard/add.svg",
      },
      {
        label: "Edit Products",
        href: "/dashboard/edit",
        icon: "/dashboard/edit.svg",
      },
    ],
  },
  {
    title: "DISCOVER",
    items: [
      {
        label: "Profile",
        href: "/dashboard/profile",
        icon: "/dashboard/profile.svg",
      },
    ],
  },
  {
    title: "AI",
    items: [
      {
        label: "Sluve",
        href: "/dashboard/theme",
        icon: "/dashboard/sluve.svg",
      },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-full font-dmsans shrink-0 flex-col items-center justify-between py-8 text-[#FEF4EC]">
      <div className="flex w-full flex-col gap-6 px-4">
        <Link href="/dashboard" className="relative w-30 h-20">
          <Image
            src={"/stocko-logo.svg"}
            alt="Logo"
            fill
            className="object-contain"
          />
        </Link>

        {/* <div className="h-px w-full bg-[#FEF4EC]/15" /> */}

        <nav className="flex w-full my-5 flex-col gap-6 pt-2">
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className="flex w-full flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold tracking-wider text-[#FEF4EC]/45 uppercase">
                  {group.title}
                </span>
                <div className="h-px flex-1 bg-[#FEF4EC]/15" />
              </div>
              <div className="mb-7">
              {group.items.map(({ label, href, icon }) => {
                const isActive = pathname === href;
                return (
                  <Link
                    key={label}
                    href={href}
                    className={`flex items-center gap-3 mt-5 text-lg transition-opacity ${
                      isActive
                        ? "text-[#A7E68F] opacity-100"
                        : "text-[#FEF4EC]/70 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={icon}
                      alt={label}
                      width={20}
                      height={20}
                      className="h-6 w-6"
                    />
                    <span>{label}</span>
                  </Link>
                );
              })}

              </div>

            </div>
          ))}
        </nav>
        {/* <div className="h-px w-full bg-[#FEF4EC]/15" /> */}
      </div>

      <div className="flex w-full mt-35 flex-col gap-6 px-4">
        <div className="flex flex-col gap-8">
          <Link
            href="/dashboard/help"
            className="flex gap-1.5 text-lg text-[#FEF4EC]/70 opacity-70 transition-opacity hover:opacity-100"
          >
            <Image
              src="/dashboard/help.svg"
              alt="Help"
              width={20}
              height={20}
              className="h-7 w-7"
            />
            <span>Help</span>
          </Link>

          <button
            type="button"
            className="flex gap-1.5 text-lg text-[#FEF4EC]/70 opacity-70 transition-opacity hover:opacity-100"
          >
            <Image
              src="/dashboard/logout.svg"
              alt="Log Out"
              width={20}
              height={20}
              className="h-7 w-7"
            />
            <span>Log Out</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
