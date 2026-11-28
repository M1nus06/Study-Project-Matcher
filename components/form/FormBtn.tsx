"use client";
import { RotateCw } from "lucide-react";
import { Button } from "../ui/button";
import { useFormStatus } from "react-dom";


export default function FormBtn({
  text,
}: {
  text: string;
}) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <RotateCw className="animate-spin" />
          <p>Saveing...</p>
        </>
      ) : (
        text
      )}
    </Button>
  );
}
