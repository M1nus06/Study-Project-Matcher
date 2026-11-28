"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FormContactProps {
  defaultType?: string;
  defaultValue?: string;
}

const CONTACT_CHANNELS = [
  { value: "LINE", label: "LINE" },
  { value: "DISCORD", label: "Discord" },
  { value: "INSTAGRAM", label: "Instagram" },
  { value: "FACEBOOK", label: "Facebook" },
  { value: "EMAIL", label: "Email" },
  { value: "PHONE", label: "Phone" },
] as const;

export default function FormContact({
  defaultType,
  defaultValue = "",
}: FormContactProps) {
  const initialType =
    defaultType &&
    CONTACT_CHANNELS.some((item) => item.value === defaultType.toUpperCase())
      ? defaultType.toUpperCase()
      : "LINE";

  const [contactType, setContactType] = useState<string>(initialType);

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="space-y-1.5">
        <Label htmlFor="contactType">Contact Channel</Label>
        <input type="hidden" name="contactType" value={contactType} />
        <Select
          value={contactType}
          onValueChange={(value) => setContactType(value ?? "LINE")}
        >
          <SelectTrigger id="contactType" className="w-full">
            <SelectValue placeholder="เลือกช่องทางติดต่อ" />
          </SelectTrigger>
          <SelectContent>
            {CONTACT_CHANNELS.map((channel) => (
              <SelectItem key={channel.value} value={channel.value}>
                {channel.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="contactValue">Contact Detail</Label>
        <Input
          id="contactValue"
          name="contactValue"
          type="text"
          defaultValue={defaultValue}
          placeholder="เช่น Line ID, Username หรือเบอร์โทร"
        />
      </div>
    </div>
  );
}