import Link from "next/link";
import { redirect } from "next/navigation";
import { GetSession } from "@/utils/auth-session";
import { getUserBranches } from "@/utils/auth-branch";
import OnboardingForm from "@/components/onboarding/OnboardingForm";

export default async function OnboardingPage() {
  const session = await GetSession();
  if (!session) redirect("/signin");

  const branches = await getUserBranches(session.user.id);
  if (branches.length > 0) redirect("/dashboard/home");

  const needsPhone = !session.user.phone;

  return (
    <main className="min-h-screen font-dmsans text-forest bg-[#FEF4EC] px-6 py-5">
     <Link
        href={"/"}
        className="underline lg:left-17 lg:top-10 absolute font-dmsans lg:text-xl text-sm text-forest"
      >
        Back To Home
      </Link>

      <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-116 flex-col items-center pt-[16vh] lg:pt-[14vh]">
        <div className="mb-8 text-center">
          <h1 className="font-grotesk text-[32px] leading-[1.2]">
            Set up your store
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            Tell us a little about your business to get started.
          </p>
        </div>

        <OnboardingForm needsPhone={needsPhone} />
      </div>
    </main>
  );
}
