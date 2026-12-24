import type { Metadata } from "next";
import Sidebar from "@/components/dashboard/Sidebar";
const Metadata: Metadata = {
  title: "Stocko Dashboard",
  description:
    "Monitor branch inventory, low-stock alerts, and expiring batches with FEFO tracking.",
};
const Layout = ({ children }: LayoutProps<"/">) => {
  return <div>{children}</div>;
};

export default Layout;
