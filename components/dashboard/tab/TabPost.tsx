import Link from "next/link";
import { Plus } from "lucide-react";
import { fetchPostAction } from "@/action/action";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import StatusBtn from "./StatusBtn";
import { Badge } from "@/components/ui/badge";
import DeletePostBtn from "@/components/post/DeletePostBtn";

export default async function TabPost({
  searchQuery = "",
}: {
  searchQuery?: string;
}) {
  const { posts } = await fetchPostAction(searchQuery);
  const trimmedQuery = searchQuery.trim();

  if (posts.length === 0) {
    return (
      <div className="rounded-lg border border-dashed py-14 px-4 text-center space-y-3">
        <p className="text-base font-medium text-foreground">
          {trimmedQuery
            ? `ไม่พบโพสต์ที่ตรงกับคำว่า "${trimmedQuery}"`
            : "คุณยังไม่มีโพสต์ในระบบ"}
        </p>
        <p className="text-sm text-muted-foreground">
          {trimmedQuery
            ? "ลองเปลี่ยนคำค้นหา หรือสร้างโพสต์หาเพื่อนร่วมทีม / กลุ่มติวใหม่ได้เลย"
            : "เริ่มสร้างโพสต์แรกเพื่อหาเพื่อนติวหนังสือหรือเพื่อนทำโปรเจกต์ได้เลย"}
        </p>
        <div className="pt-1">
          <Link
            href="/post/create"
            className={cn(buttonVariants({ size: "sm" }))}
          >
            <Plus className="h-4 w-4 mr-1.5" />
            สร้างโพสต์ใหม่
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {posts.map((post) => (
          <Card key={post.id} className="flex flex-col justify-between">
            <div>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{post.type}</Badge>
                    <Badge
                      variant={post.status === "OPEN" ? "default" : "secondary"}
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

              <CardContent className="space-y-3 mt-2">
                <p className="text-sm line-clamp-3">{post.description}</p>

                {post.requiredTags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {post.requiredTags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </div>

            <CardFooter className="flex flex-col items-stretch gap-2 text-xs text-muted-foreground border-t pt-3">
              <div className="flex justify-between">
                <span>{post.scheduleNote || "ไม่ระบุเวลา"}</span>
                <span>คำขอเข้าร่วม: {post.joinRequests.length}</span>
              </div>
              <div className="flex justify-end">
                <StatusBtn status={post.status} postId={post.id} />
              </div>
              <DeletePostBtn postId={post.id} postTitle={post.title} />
            </CardFooter>
          </Card>
        ))}
      </div>
    </main>
  );
}