import { Suspense } from "react";
import DashboardSearchBar from "@/components/dashboard/DashboardSearchBar";
import TabPost from "@/components/dashboard/tab/TabPost";
import TabRequest from "@/components/dashboard/tab/TabRequest";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CreatePostButton from "@/components/dashboard/CreatePostButton";

export const instant = false;

interface DashboardPageProps {
  searchParams: Promise<{ q?: string; tab?: string }>;
}

export default async function DashboardPage({
  searchParams,
}: DashboardPageProps) {
  const { q = "", tab = "posts" } = await searchParams;
  const activeTab = tab === "requests" ? "requests" : "posts";

  return (
    <main className="max-w-6xl mx-auto px-4 py-6 pb-24 space-y-6">
      <h1   className="text-2xl text-blue-900 text-center py-6">ขอความกรุณาลบโพสต์หลังเสร็จงาน</h1>
      <Suspense fallback={null}>
        <DashboardSearchBar />
      </Suspense>

      <Tabs defaultValue={activeTab} className="w-full space-y-6">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
          <TabsTrigger value="posts">Your post</TabsTrigger>
          <TabsTrigger value="requests">Your request</TabsTrigger>
        </TabsList>

        <TabsContent value="posts">
          <TabPost key={`posts-${q}`} searchQuery={q} />
        </TabsContent>

        <TabsContent value="requests">
          <TabRequest key={`requests-${q}`} searchQuery={q} />
        </TabsContent>
      </Tabs>
      <CreatePostButton />
    </main>
  );
}
