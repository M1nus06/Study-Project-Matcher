import Link from "next/link";
import { Bell } from "lucide-react";
import { fetchPendingRequestCountAction } from "@/action/action";
import { Badge } from "@/components/ui/badge";

export default async function NotificationNavLink() {
  const pendingCount = await fetchPendingRequestCountAction();

  return (
    <Link
      href="/dashboard/notifications"
      className="relative inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
    >
      <Bell className="h-4 w-4" />
      <span>Notifications</span>

      {pendingCount > 0 && (
        <Badge
          variant="destructive"
          className="h-5 min-w-5 px-1.5 text-xs justify-center rounded-full"
        >
          {pendingCount > 99 ? "99+" : pendingCount}
        </Badge>
      )}
    </Link>
  );
}