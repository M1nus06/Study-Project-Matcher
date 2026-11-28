"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { dismissRejectedRequestAction } from "@/action/action";

interface DismissRequestBtnProps {
  requestId: string;
}

export default function DismissRequestBtn({
  requestId,
}: DismissRequestBtnProps) {
  const [isPending, startTransition] = useTransition();

  const handleDismiss = () => {
    startTransition(async () => {
      const res = await dismissRejectedRequestAction(requestId);
      if (res.success) {
        toast.success(res.message);
      } else {
        toast.error(res.message);
      }
    });
  };

  return (
    <Button
      type="button"
      size="sm"
      variant="outline"
      disabled={isPending}
      onClick={handleDismiss}
    >
      {isPending ? "กำลังดำเนินการ..." : "ตกลง"}
    </Button>
  );
}