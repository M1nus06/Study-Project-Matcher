"use client";
import { useState } from "react";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export default function SelectType() {
  const [postType, setPostType] = useState<"PROJECT" | "STUDY">("PROJECT");
  return (
    <div className="space-y-2 w-full">
      <Label htmlFor="type">ประเภทโพสต์</Label>
      <input type="hidden" name="type" value={postType} />
      <Select
        value={postType}
        onValueChange={(val) => setPostType(val as "PROJECT" | "STUDY")}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="เลือกประเภทโพสต์" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="PROJECT">หาเพื่อนทำโปรเจกต์ (Project)</SelectItem>
          <SelectItem value="STUDY">
            หาเพื่อนติวหนังสือ (Study Group)
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
