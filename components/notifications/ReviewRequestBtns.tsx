"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { reviewJoinRequestAction } from "@/action/action";

interface ReviewRequestBtnsProps {
  requestId: string;
  status: string;
  isFull?: boolean;
}

export default function ReviewRequestBtns({
  requestId,
  status,
  isFull = false,
}: ReviewRequestBtnsProps) {
  const [isPending, startTransition] = useTransition();

  if (status !== "PENDING") {
    return null;
  }

  const handleDecision = (decision: "APPROVED" | "REJECTED") => {
    startTransition(async () => {
      const res = await reviewJoinRequestAction(requestId, decision);
      if (res.success) {
        toast.success(res.message);
      } else {
        toast.error(res.message);
      }
    });
  };

  return (
    <div className="flex items-center gap-2">
      <Button
        type="button"
        size="sm"
        disabled={isPending || isFull}
        onClick={() => handleDecision("APPROVED")}
      >
        {isPending ? "กำลังทำรายการ..." : "รับเข้าทีม"}
      </Button>
      <Button
        type="button"
        size="sm"
        variant="destructive"
        disabled={isPending}
        onClick={() => handleDecision("REJECTED")}
      >
        ปฏิเสธ
      </Button>
    </div>
  );
}