import { GetSession } from "@/utils/auth-session";
import { redirect } from "next/navigation";
import StoreOverview from "@/components/dashboard/home/overview";
export default async function DashboardPage() {
  const session = await GetSession();
  if (!session) redirect("/signin");
  const { name, gender } = session.user;
  const avatarUrl =
    gender === "male" ? "/avatar/male.jpg" : "/avatar/female.jpg";
  const emptyData = { userName: name, userAvatarUrl: avatarUrl };

  return (
    <div>
      <StoreOverview data={emptyData} />
    </div>
  );
}
