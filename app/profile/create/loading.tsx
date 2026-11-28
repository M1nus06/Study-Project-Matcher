export default function CreateProfileLoading() {
  return (
    <main className="container py-6 flex flex-col">
      {/* หัวข้อ Create New Profile */}
      <div className="h-8 w-52 rounded-md bg-muted animate-pulse mb-6" />

      {/* กรอบฟอร์มหลักตรงกับหน้า CreateProfilePage */}
      <div className="border p-8 rounded-md space-y-4 shadow">
        {/* กริด 2 คอลัมน์: Name, Faculty, Major, Year */}
        <div className="grid sm:grid-cols-2 gap-x-4 gap-y-4">
          <div className="space-y-2">
            <div className="h-4 w-14 rounded bg-muted animate-pulse" />
            <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-16 rounded bg-muted animate-pulse" />
            <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-14 rounded bg-muted animate-pulse" />
            <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-12 rounded bg-muted animate-pulse" />
            <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
          </div>
        </div>

        {/* Your bio */}
        <div className="space-y-2">
          <div className="h-4 w-20 rounded bg-muted animate-pulse" />
          <div className="h-24 w-full rounded-md bg-muted animate-pulse" />
        </div>

        {/* Your skills */}
        <div className="space-y-2">
          <div className="h-4 w-56 rounded bg-muted animate-pulse" />
          <div className="h-20 w-full rounded-md bg-muted animate-pulse" />
        </div>

        {/* FormContact */}
        <div className="grid sm:grid-cols-2 gap-4 pt-1">
          <div className="space-y-2">
            <div className="h-4 w-24 rounded bg-muted animate-pulse" />
            <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-24 rounded bg-muted animate-pulse" />
            <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
          </div>
        </div>

        {/* ปุ่ม Create Profile */}
        <div className="pt-2">
          <div className="h-10 w-32 rounded-md bg-muted animate-pulse" />
        </div>
      </div>
    </main>
  );
}
