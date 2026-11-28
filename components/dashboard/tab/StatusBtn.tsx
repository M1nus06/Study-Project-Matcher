"use client"
import { togglePostStatusAction } from "@/action/action";
import { Button } from "@/components/ui/button";
import { useTransition } from "react";
import { toast } from "sonner";

type ToggleStatusBtn = {
  postId: string;
  status: "OPEN" | "CLOSED";
};

export default function StatusBtn({ postId, status }: ToggleStatusBtn) {
  const [pending, startTransition] = useTransition();

  const hdlToggle = () => {
    startTransition(async () => {
      const res = await togglePostStatusAction(postId, status);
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
      size={"sm"}
      variant={status === "OPEN" ? "destructive" : "outline"}
      disabled={pending}
      onClick={hdlToggle}
    >
      {pending
        ? "updating"
        : status === "OPEN"
          ? "ปิดรับสมัคร"
          : "เปิดรับสมัคร"}
    </Button>
  );
}
