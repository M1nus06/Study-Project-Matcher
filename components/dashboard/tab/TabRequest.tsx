import Link from "next/link";
import { fetchMyRequestsAction } from "@/action/action";
import DismissRequestBtn from "@/components/dashboard/DismissRequestBtn";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default async function TabRequest({
  searchQuery = "",
}: {
  searchQuery?: string;
}) {
  const { requests } = await fetchMyRequestsAction(searchQuery);

  if (requests.length === 0) {
    return (
      <div className="rounded-lg border py-12 text-center text-sm text-muted-foreground">
        คุณยังไม่ได้ส่งคำขอเข้าร่วมโพสต์ใดๆ
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {requests.map((req) => (
        <Card key={req.id} className="flex flex-col justify-between shadow-sm">
          <div>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <Badge variant="outline">{req.post.type}</Badge>
                <Badge
                  variant={
                    req.status === "APPROVED"
                      ? "default"
                      : req.status === "REJECTED"
                        ? "destructive"
                        : "secondary"
                  }
                >
                  {req.status}
                </Badge>
              </div>

              <CardTitle className="mt-2 text-base">
                <Link
                  href={`/posts/${req.post.id}`}
                  className="hover:underline"
                >
                  {req.post.title}
                </Link>
              </CardTitle>
              <CardDescription>
                เจ้าของโพสต์: {req.post.author?.name || "ผู้ใช้งาน"}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-2 text-sm">
              <p className="rounded-md bg-muted/50 p-3 text-foreground">
                {req.message}
              </p>

              {req.status === "REJECTED" && (
                <p className="text-xs text-destructive">
                  คำขอของคุณถูกปฏิเสธ กด "ตกลง"
                  เพื่อลบรายการนี้และส่งคำขอใหม่ได้
                </p>
              )}
            </CardContent>
          </div>

          <CardFooter className="flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
            <span>
              สมาชิก {req.post.currentMembers}/{req.post.maxMembers} คน
            </span>

            <div className="flex items-center gap-2">
              {req.status === "REJECTED" && (
                <DismissRequestBtn requestId={req.id} />
              )}

              {req.status === "APPROVED" && (
                <Link
                  href={`/profile/${req.post.author.id}`}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                  )}
                >
                  ดูข้อมูลติดต่อ
                </Link>
              )}
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
