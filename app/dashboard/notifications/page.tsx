import Link from "next/link";
import { fetchIncomingRequestsAction } from "@/action/action";
import ReviewRequestBtns from "@/components/notifications/ReviewRequestBtns";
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

export const instant = false

export default async function NotificationsPage() {
  const { requests } = await fetchIncomingRequestsAction();

  return (
    <main className="max-w-6xl mx-auto px-4 py-6 pb-24 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Notifications</h1>
        <p className="text-sm text-muted-foreground">
          คำขอเข้าร่วมที่ส่งเข้ามาหาโพสต์ของคุณ
        </p>
      </div>

      {requests.length === 0 ? (
        <div className="rounded-lg border py-12 text-center text-sm text-muted-foreground">
          ยังไม่มีคำขอเข้าร่วมส่งเข้ามา
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {requests.map((req) => {
            const isFull = req.post.currentMembers >= req.post.maxMembers;

            return (
              <Card key={req.id} className="flex flex-col justify-between shadow-sm">
                <div>
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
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
                      <span className="text-sm font-medium text-muted-foreground">
                        {req.post.currentMembers}/{req.post.maxMembers} คน
                      </span>
                    </div>

                    <CardTitle className="mt-2 text-base">
                      {req.post.title}
                    </CardTitle>
                    <CardDescription>
                      ผู้ขอ: {req.user?.name || req.user?.email || "ผู้ใช้งาน"}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-2 text-sm">
                    <p className="rounded-md bg-muted/50 p-3 text-foreground">
                      {req.message}
                    </p>
                  </CardContent>
                </div>

                <CardFooter className="flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
                  <span>โพสต์: {req.post.status}</span>

                  <div className="flex items-center gap-2">
                    <ReviewRequestBtns
                      requestId={req.id}
                      status={req.status}
                      isFull={isFull}
                    />

                    {req.status === "APPROVED" && (
                      <Link
                        href={`/profile/${req.user.id}`}
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" })
                        )}
                      >
                        ดูโปรไฟล์
                      </Link>
                    )}
                  </div>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </main>
  );
}