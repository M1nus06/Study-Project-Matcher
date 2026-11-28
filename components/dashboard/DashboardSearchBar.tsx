"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface DashboardSearchBarProps {
  placeholder?: string;
}

export default function DashboardSearchBar({
  placeholder = "Search projects or study groups...",
}: DashboardSearchBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlQuery = searchParams.get("q") ?? "";
  const [value, setValue] = useState(urlQuery);

  const isTypingRef = useRef(false);
  const pendingUrlValueRef = useRef<string | null>(null);

  useEffect(() => {
    if (pendingUrlValueRef.current !== null) {
      if (urlQuery === pendingUrlValueRef.current) {
        pendingUrlValueRef.current = null;
        if (!isTypingRef.current) {
          setValue(urlQuery);
        }
      }
      return;
    }

    if (!isTypingRef.current) {
      setValue(urlQuery);
    }
  }, [urlQuery]);

  const commitSearchUrl = useDebouncedCallback((nextQuery: string) => {
    const trimmed = nextQuery.trim();
    const params = new URLSearchParams(searchParams.toString());

    if (trimmed) {
      params.set("q", trimmed);
    } else {
      params.delete("q");
    }

    const nextUrl = params.toString()
      ? `${pathname}?${params.toString()}`
      : pathname;

    pendingUrlValueRef.current = trimmed;
    router.replace(nextUrl, { scroll: false });
  }, 200);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = e.target.value;
    isTypingRef.current = true;
    setValue(nextValue);
    commitSearchUrl(nextValue);
  };

  const handleBlur = () => {
    isTypingRef.current = false;
    if (pendingUrlValueRef.current === null) {
      setValue(urlQuery);
    }
  };

  const handleClear = () => {
    isTypingRef.current = false;
    setValue("");
    commitSearchUrl.cancel();

    const params = new URLSearchParams(searchParams.toString());
    params.delete("q");
    const nextUrl = params.toString()
      ? `${pathname}?${params.toString()}`
      : pathname;

    pendingUrlValueRef.current = "";
    router.replace(nextUrl, { scroll: false });
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
      <Input
        type="text"
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder={placeholder}
        className="pl-9 pr-9 [&::-webkit-search-cancel-button]:hidden"
        aria-label="ค้นหาโพสต์ใน Dashboard"
      />
      {value && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={handleClear}
          className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground hover:text-foreground"
          aria-label="ล้างคำค้นหา"
        >
          <X className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}
