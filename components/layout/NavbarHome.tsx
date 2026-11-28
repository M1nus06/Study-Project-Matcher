import Link from "next/link";
import SignInBtn from "@/components/navbar/DropProfile";

export default function NavbarHome() {
  return (
    <header className="bg-background border-b py-4">
      <div className="container flex h-10 items-center justify-between mx-auto">
        <div className="flex items-center gap-6 ">
          <Link href={"/"} className="font-bold text-2xl">
            Study & Projuct Matcher
          </Link>
        </div>
        <SignInBtn />
      </div>
    </header>
  );
}
