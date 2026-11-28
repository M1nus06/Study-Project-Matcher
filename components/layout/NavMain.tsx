import Link from "next/link";
import { Button } from "../ui/button";
import { UserButton } from "@clerk/nextjs";
import { DropMenuProfile } from "../navbar/DropProfile";
import NotificationNavLink from "../notifications/NotificationNavLink";

function NavMain() {
  return (
    <header className="bg-background border-b py-4">
      <div className="container flex h-10 items-center justify-between mx-auto">
        <div className="flex items-center gap-6 ">
          <Link href={"/"} className="font-bold text-2xl">
            Study & Projuct Matcher
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link
              href={"/dashboard"}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Dashboard
            </Link>

            <NotificationNavLink />
          </nav>
        </div>
        <div className="flex itens-center gap-4">
          <DropMenuProfile />
        </div>
      </div>
    </header>
  );
}
export default NavMain;
