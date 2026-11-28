"use client";

import { useActionState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { FormActionProps } from "@/utils/type";

interface FormContainerProps {
  action: FormActionProps;
  children: React.ReactNode;
  onSuccess?: () => void;
}

export default function FormContainer({
  action,
  children,
  onSuccess,
}: FormContainerProps) {
  const [state, formAction] = useActionState(action, {
    message: "",
  });
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (!state?.message) return;

    toast(state.message);

    // ปรับเงื่อนไขข้อความให้ตรงกับข้อความตอนส่งคำขอสำเร็จใน requestAction ของคุณ
    const isSuccess =
      state.message.includes("สำเร็จ") || state.message.includes("ส่งคำขอแล้ว");

    if (isSuccess) {
      onSuccess?.();
    }
  }, [state, onSuccess]);

  return <form action={formAction}>{children}</form>;
}