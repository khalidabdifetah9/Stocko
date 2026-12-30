// app/callback/page.tsx
import { redirect } from "next/navigation";
import { GetSession } from "@/utils/auth-session";
import { getUserBranches } from "@/utils/auth-branch";

export default async function AuthCallbackPage() {
  const session = await GetSession();
  if (!session) redirect("/signin");

  const branches = await getUserBranches(session.user.id);
  if (branches.length === 0) redirect("/onboarding");

  redirect("/dashboard/home");
}
