import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { GetSession } from "@/utils/auth-session";
import Sidebar from "@/components/dashboard/Sidebar";
export const metadata: Metadata = {
  title: "Stocko Dashboard",
  description:
    "Monitor branch inventory, low-stock alerts, and expiring batches with FEFO tracking.",
};

const Layout = async ({ children }: LayoutProps<"/">) => {
  const session = await GetSession();
  if (!session) redirect("/signin");
  return (
    <div className="flex min-h-screen   bg-[#0B1D0B] pt-2">
      <div className="w-2/13 fixed h-screen left-0 shrink-0 overflow-y-auto">
        <Sidebar />
      </div>
      <div className="w-11/13 bg-[#DDDFD3] ml-[15.5vw] rounded-[28px]  ">
        {children}
      </div>
    </div>
  );
};

export default Layout;
