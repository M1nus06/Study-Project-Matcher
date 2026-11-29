import HomePage from "@/components/navbar/HomePage";
import NavbarHome from "@/components/layout/NavbarHome";
import NavMain from "@/components/layout/NavMain";
import { Show } from "@clerk/nextjs";
import { Suspense } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { fetchFeedPostsAction, getCurrentDbUser } from "@/action/action";
import { Badge } from "@/components/ui/badge";
import RequestModalBtn from "@/components/dashboard/tab/RequestBtn";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export const instant = false;

type HomePageProps = {
  searchParams: Promise<{ search?: string }>;
};

export default async function Home({ searchParams }: HomePageProps) {
  const {userId,sessionClaims} = await auth()
  const claims = sessionClaims as {hasProfile:boolean} | null
  if (userId && !claims?.hasProfile) {
  const dbUser = await getCurrentDbUser(userId);
  if (!dbUser) {
    redirect("/profile/create");
  }
}

  const { search } = await searchParams;
  const { posts } = await fetchFeedPostsAction({ search });
  return (
    <div className="flex flex-col min-h-screen">
      <Suspense>
        <Show when={"signed-out"}>
          <header>
            <NavbarHome />
          </header>
          <HomePage />
        </Show>
      </Suspense>

      <Suspense>
        <Show when={"signed-in"}>
          <header>
            <NavMain />
          </header>
          <main className="max-w-6xl mx-auto px-4 py-6 pb-24">
            {posts.length === 0 ? (
              <div className="rounded-lg border py-12 text-center text-sm text-muted-foreground">
                ยังไม่มีประกาศในระบบ
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {posts.map((post) => (
                  <Card
                    key={post.id}
                    className="shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <CardHeader>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{post.type}</Badge>
                            <Badge
                              variant={
                                post.status === "OPEN" ? "default" : "secondary"
                              }
                            >
                              {post.status}
                            </Badge>
                          </div>
                          <span className="text-sm font-medium text-muted-foreground">
                            {post.currentMembers}/{post.maxMembers} คน
                          </span>
                        </div>

                        <CardTitle className="mt-2">{post.title}</CardTitle>
                        <CardDescription>
                          {post.courseName ? `${post.courseName} • ` : ""}
                          {post.locationOrMode}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="space-y-3">
                        <p className="text-sm line-clamp-3">
                          {post.description}
                        </p>

                        {post.requiredTags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {post.requiredTags.map((tag, index) => (
                              <Badge key={index} variant="secondary">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </div>

                    <CardFooter className="flex justify-between text-xs text-muted-foreground border-t pt-3">
                      <span>{post.scheduleNote || "ไม่ระบุเวลา"}</span>
                      <span>คำขอเข้าร่วม: {post._count.joinRequests}</span>
                      <RequestModalBtn
                        postId={post.id}
                        postTitle={post.title}
                        isOwnPost={post.isOwnPost}
                        alreadyRequested={post.alreadyRequested}
                        isClosed={
                          post.status !== "OPEN" ||
                          post.currentMembers >= post.maxMembers
                        }
                      />
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
          </main>
        </Show>
      </Suspense>
    </div>
  );
}
