import { SignOutButton } from "@clerk/nextjs";
import { Button } from "../ui/button";

export default function SignOutBtn() {
  return (
    <div>
        <SignOutButton>
            <Button className={'w-full'} variant={'outline'}>Sign Out</Button>
        </SignOutButton>
    </div>
  )
}