import Link from "next/link";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";

export default function CreatePostButton() {
  return (
    <Button
      className={
        "fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition-all hover:scale-105 active:scale-95"
      }
    >
      <Link href={"/post/create"} aria-label="Create Post">
        <Plus className="h-10 w-10 stroke-4" />
      </Link>
    </Button>
  );
}
