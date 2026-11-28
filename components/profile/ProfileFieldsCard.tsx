import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ProfileFieldsCardProps {
  profile: Record<string, unknown>;
}

const formatFieldValue = (value: unknown): string => {
  if (value === null || value === undefined || value === "") {
    return "-";
  }
  if (value instanceof Date) {
    return value.toLocaleString("th-TH");
  }
  if (typeof value === "boolean") {
    return value ? "ใช่" : "ไม่ใช่";
  }
  if (typeof value === "object") {
    return JSON.stringify(value, null, 2);
  }
  return String(value);
};

export default function ProfileFieldsCard({ profile }: ProfileFieldsCardProps) {
  const hiddenKeys = new Set([
    "id",
    "clerkId",
    "posts",
    "joinRequests",
    "createdAt",
    "updatedAt",
  ]);

  const fieldLabels: Record<string, string> = {
    contactType: "ช่องทางติดต่อ",
    contactValue: "ข้อมูลติดต่อ",
  };
  const entries = Object.entries(profile).filter(
    ([key]) => !hiddenKeys.has(key),
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">รายละเอียดโปรไฟล์</CardTitle>
        <CardDescription>ข้อมูลที่บันทึกไว้ในระบบทั้งหมด</CardDescription>
      </CardHeader>

      <CardContent className="divide-y">
        {entries.map(([key, value]) => (
          <div
            key={key}
            className="py-3 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 text-sm"
          >
            <span className="font-medium text-muted-foreground shrink-0">
              {fieldLabels[key] ?? key}
            </span>

            {Array.isArray(value) ? (
              value.length > 0 ? (
                <div className="flex flex-wrap gap-1.5 sm:justify-end">
                  {value.map((item, idx) => (
                    <Badge key={idx} variant="secondary">
                      {formatFieldValue(item)}
                    </Badge>
                  ))}
                </div>
              ) : (
                <span className="text-muted-foreground">-</span>
              )
            ) : (
              <span className="text-foreground break-words sm:text-right whitespace-pre-wrap">
                {formatFieldValue(value)}
              </span>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
