import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchApplicantProfileAction } from "@/action/action";
import ProfileFieldsCard from "@/components/profile/ProfileFieldsCard";
import ProfilePostsCard from "@/components/profile/ProfilePostsCard";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const instant = false;

interface ApplicantProfilePageProps {
  params: Promise<{ id: string }>;
}

export default async function ApplicantProfilePage({
  params,
}: ApplicantProfilePageProps) {
  const { id } = await params;
  const { profile } = await fetchApplicantProfileAction(id);

  if (!profile) {
    notFound();
  }

  const profileRecord = profile as Record<string, unknown>;
  const displayName =
    typeof profileRecord.name === "string" && profileRecord.name.trim()
      ? profileRecord.name
      : "โปรไฟล์ผู้สมัคร";

  const posts = Array.isArray(profileRecord.posts)
    ? (profileRecord.posts as Array<{
        id: string;
        title: string;
        type: string;
        status: string;
        currentMembers: number;
        maxMembers: number;
      }>)
    : [];

  return (
    <main className="max-w-4xl mx-auto px-4 py-8 pb-24 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{displayName}</h1>
          <p className="text-sm text-muted-foreground">
            ข้อมูลทั้งหมดที่มีในโปรไฟล์ของผู้ใช้งาน
          </p>
        </div>

        <Link
          href="/dashboard/notifications"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
        >
          กลับหน้า Notifications
        </Link>
      </div>

      <ProfileFieldsCard profile={profileRecord} />
    </main>
  );
}
