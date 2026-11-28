import { Show, SignInButton } from "@clerk/nextjs";
import { Button } from "../ui/button";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="bg-blue-50 flex-1">
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Create and join team project matcher
        </h2>
        <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
          Built or join team that want team members platform.
        </p>
        <Show when={"signed-out"}>
          <SignInButton mode="modal">
            <Button>Get Started</Button>
          </SignInButton>
        </Show>
      </div>
    </div>
  );
}
