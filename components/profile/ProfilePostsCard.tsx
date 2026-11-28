import Link from "next/link";
import DeletePostBtn from "@/components/post/DeletePostBtn";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ProfilePostItem {
  id: string;
  title: string;
  type: string;
  status: string;
  currentMembers: number;
  maxMembers: number;
}

interface ProfilePostsCardProps {
  posts: ProfilePostItem[];
  isOwner?: boolean;
}

export default function ProfilePostsCard({
  posts,
  isOwner = false,
}: ProfilePostsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">
          โพสต์ที่สร้าง ({posts.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {posts.length === 0 ? (
          <p className="text-sm text-muted-foreground">ไม่มีโพสต์ที่สร้าง</p>
        ) : (
          posts.map((post) => (
            <div
              key={post.id}
              className="rounded-lg border p-3 flex items-center justify-between gap-2 text-sm transition-colors hover:bg-muted/50"
            >
              <p className="font-medium truncate hover:underline">
                {post.title}
              </p>
              <p className="text-xs text-muted-foreground">
                {post.type} • {post.status} • {post.currentMembers}/
                {post.maxMembers} คน
              </p>

              <div className="flex items-center gap-2 shrink-0">
                <Badge variant="outline">{post.status}</Badge>
                {isOwner && (
                  <DeletePostBtn postId={post.id} postTitle={post.title} />
                )}
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
