import Link from "next/link";
import { redirect } from "next/navigation";
import { fetchMyProfileAction } from "@/action/action";
import ProfileFieldsCard from "@/components/profile/ProfileFieldsCard";
import ProfilePostsCard from "@/components/profile/ProfilePostsCard";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const instant = false

export default async function MyProfilePage() {
  const { profile } = await fetchMyProfileAction();

  if (!profile) {
    redirect("/profile/create");
  }

  const profileRecord = profile as Record<string, unknown>;
  const displayName =
    typeof profileRecord.name === "string" && profileRecord.name.trim()
      ? profileRecord.name
      : "โปรไฟล์ของฉัน";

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
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{displayName}</h1>
          <p className="text-sm text-muted-foreground">
            ข้อมูลโปรไฟล์และโพสต์ทั้งหมดของคุณ
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/profile/edit"
            className={cn(buttonVariants({ variant: "default", size: "sm" }))}
          >
            แก้ไขโปรไฟล์
          </Link>
          <Link
            href="/dashboard"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            ไปหน้า Dashboard
          </Link>
        </div>
      </div>

      <ProfileFieldsCard profile={profileRecord} />
      <ProfilePostsCard posts={posts} isOwner={true} />
    </main>
  );
}