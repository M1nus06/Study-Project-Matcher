import { SignInButton } from "@clerk/nextjs";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CircleUserRound, Menu } from "lucide-react";
import { links } from "@/utils/links";
import Link from "next/link";
import SignOutBtn from "./SignOutBtn";

export default function SignInBtn() {
  return (
    <div>
      <SignInButton mode="modal">
        <Button>Sign In</Button>
      </SignInButton>
    </div>
  );
}

export function DropMenuProfile() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        <Menu />
        <CircleUserRound />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
        </DropdownMenuGroup>
        {links.map(el =>(
          <DropdownMenuItem key={el.href}>
            <Link href={el.href}>{el.label}</Link>
          </DropdownMenuItem>
        ))}
        <SignOutBtn/>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
