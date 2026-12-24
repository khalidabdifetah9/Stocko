import StoreOverview from "@/components/dashboard/home/overview";
import Sidebar from "@/components/dashboard/Sidebar";
export default async function DashboardPage() {
  // Fetch session + branch summary on the server here when ready.
  const emptyData = {};

  return (
    <div className="flex min-h-screen  bg-[#0B1D0B] p-3 lg:p-4">
      <div className="w-2/13" >
        <Sidebar />
      </div>
      <div className="w-11/13">
        <StoreOverview data={emptyData} />
      </div>
    </div>
  );
}
