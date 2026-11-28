"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import FormContainer from "@/components/form/FormContainer";
import FormInput from "@/components/form/FormInput";
import { requestAction } from "@/action/action";
import { cn } from "@/lib/utils";

interface RequestModalBtnProps {
  postId: string;
  postTitle?: string;
  isOwnPost?: boolean;
  alreadyRequested?: boolean;
  isClosed?: boolean;
}

export default function RequestModalBtn({
  postId,
  postTitle,
  isOwnPost = false,
  alreadyRequested = false,
  isClosed = false,
}: RequestModalBtnProps) {
  const [open, setOpen] = useState(false);

  if (isOwnPost) {
    return (
      <Badge variant="outline" className="text-xs">
        โพสต์ของคุณ
      </Badge>
    );
  }

  if (alreadyRequested) {
    return (
      <Badge variant="secondary" className="text-xs">
        ส่งคำขอแล้ว
      </Badge>
    );
  }

  if (isClosed) {
    return (
      <Badge variant="secondary" className="text-xs">
        ปิดรับสมัคร
      </Badge>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className={cn(buttonVariants({ size: "sm" }))}>
        Request
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>ส่งคำขอเข้าร่วม</DialogTitle>
          <DialogDescription>
            {postTitle
              ? `ส่งข้อความแนะนำตัวไปยังประกาศ "${postTitle}"`
              : "พิมพ์ข้อความแนะนำตัวหรือทักษะของคุณสั้นๆ"}
          </DialogDescription>
        </DialogHeader>

        <FormContainer
          action={requestAction}
          onSuccess={() => setOpen(false)}
        >
          <div className="space-y-4">
            <input type="hidden" name="postId" value={postId} />

            <FormInput
              name="message"
              label="ข้อความ"
              type="text"
              placeholder="เช่น อยากจอยติว / ถนัด Frontend..."
            />

            <DialogFooter className="gap-2 sm:gap-0">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                ยกเลิก
              </Button>
              <Button type="submit">ส่งคำขอ</Button>
            </DialogFooter>
          </div>
        </FormContainer>
      </DialogContent>
    </Dialog>
  );
}