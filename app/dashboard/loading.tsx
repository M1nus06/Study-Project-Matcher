import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

export default function HomeLoading() {
  const skeletonCards = Array.from({ length: 6 });

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 pb-24 space-y-6">
      {/* แถบค้นหา / ตัวกรอง / ปุ่มสร้างประกาศ */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="h-10 w-full sm:max-w-sm rounded-md bg-muted animate-pulse" />
        <div className="flex items-center gap-2">
          <div className="h-9 w-24 rounded-md bg-muted animate-pulse" />
          <div className="h-9 w-28 rounded-md bg-muted animate-pulse" />
        </div>
      </div>

      {/* กริดการ์ดรายการประกาศ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skeletonCards.map((_, index) => (
          <Card key={index} className="flex flex-col justify-between">
            <CardHeader className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="h-5 w-20 rounded-full bg-muted animate-pulse" />
                <div className="h-4 w-16 rounded bg-muted animate-pulse" />
              </div>
              <div className="h-5 w-4/5 rounded bg-muted animate-pulse" />
              <div className="h-4 w-full rounded bg-muted animate-pulse" />
              <div className="h-4 w-2/3 rounded bg-muted animate-pulse" />
            </CardHeader>

            <CardContent className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                <div className="h-5 w-14 rounded-md bg-muted animate-pulse" />
                <div className="h-5 w-16 rounded-md bg-muted animate-pulse" />
                <div className="h-5 w-12 rounded-md bg-muted animate-pulse" />
              </div>
            </CardContent>

            <CardFooter className="pt-3 border-t flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-full bg-muted animate-pulse" />
                <div className="h-4 w-24 rounded bg-muted animate-pulse" />
              </div>
              <div className="h-8 w-20 rounded-md bg-muted animate-pulse" />
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}