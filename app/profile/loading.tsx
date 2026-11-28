import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function ProfileLoading() {
  const rows = Array.from({ length: 9 });

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
      {/* ส่วนหัวโปรไฟล์ / ปุ่มแก้ไข */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-14 w-14 rounded-full bg-muted animate-pulse shrink-0" />
          <div className="space-y-2">
            <div className="h-5 w-36 rounded bg-muted animate-pulse" />
            <div className="h-4 w-48 rounded bg-muted animate-pulse" />
          </div>
        </div>
        <div className="h-9 w-24 rounded-md bg-muted animate-pulse" />
      </div>

      {/* การ์ดรายละเอียดโปรไฟล์ (ตรงกับ ProfileFieldsCard) */}
      <Card>
        <CardHeader className="space-y-2">
          <div className="h-5 w-36 rounded bg-muted animate-pulse" />
          <div className="h-4 w-48 rounded bg-muted animate-pulse" />
        </CardHeader>

        <CardContent className="divide-y">
          {rows.map((_, idx) => (
            <div
              key={idx}
              className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
            >
              <div className="h-4 w-24 rounded bg-muted animate-pulse" />
              <div className="h-4 w-40 rounded bg-muted animate-pulse" />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}