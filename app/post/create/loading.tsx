export default function CreatePostLoading() {
  return (
    <div className="w-full px-6 md:px-10 py-6 space-y-4">
      {/* หัวข้อ Create New Post ด้านซ้ายบน */}
      <div className="h-8 w-48 rounded-md bg-muted animate-pulse" />

      {/* ปุ่ม ← Back ด้านขวาบนเหนือกรอบฟอร์ม */}
      <div className="flex justify-end">
        <div className="h-9 w-20 rounded-md bg-muted animate-pulse" />
      </div>

      {/* กรอบฟอร์มหลักยาวเต็มความกว้าง */}
      <div className="w-full rounded-xl border bg-card p-6 space-y-5 shadow-sm">
        {/* แถวที่ 1: Title | CourseName (Optional) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="h-4 w-12 rounded bg-muted animate-pulse" />
            <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-36 rounded bg-muted animate-pulse" />
            <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
          </div>
        </div>

        {/* แถวที่ 2: Required skills | Maxmembers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="h-4 w-52 rounded bg-muted animate-pulse" />
            <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-28 rounded bg-muted animate-pulse" />
            <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
          </div>
        </div>

        {/* แถวที่ 3: ประเภทโพสต์ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="h-4 w-24 rounded bg-muted animate-pulse" />
            <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
          </div>
        </div>

        {/* แถวที่ 4: สถานที่ / รูปแบบการนัด | ช่วงเวลาที่สะดวก (ไม่บังคับ) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="h-4 w-40 rounded bg-muted animate-pulse" />
            <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-48 rounded bg-muted animate-pulse" />
            <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
          </div>
        </div>

        {/* แถวที่ 5: Description ยาวเต็มกรอบ */}
        <div className="space-y-2">
          <div className="h-4 w-24 rounded bg-muted animate-pulse" />
          <div className="h-24 w-full rounded-md bg-muted animate-pulse" />
        </div>

        {/* ปุ่ม Create Post มุมล่างซ้าย */}
        <div className="pt-1">
          <div className="h-10 w-28 rounded-md bg-muted animate-pulse" />
        </div>
      </div>
    </div>
  );
}