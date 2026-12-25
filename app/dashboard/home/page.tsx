import StoreOverview from "@/components/dashboard/home/overview";
export default async function DashboardPage() {
  // Fetch session + branch summary on the server here when ready.
  const emptyData = {};

  return (
    <div>
      <StoreOverview data={emptyData} />
    </div>
  );
}
