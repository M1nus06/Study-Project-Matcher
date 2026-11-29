import FormBtn from "@/components/form/FormBtn";
import FormContact from "@/components/form/FormContact";
import FormContainer from "@/components/form/FormContainer";
import FormInput from "@/components/form/FormInput";
import FormText, { FormText2 } from "@/components/form/FormText";
import { createProfileAction, getCurrentDbUser } from "@/action/action";
import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export const instant = false;

export default async function CreateProfilePage() {
  const { userId, sessionClaims } = await auth();
  const claims = sessionClaims as { hasProfile: Boolean } | null;
  if (!userId) {
    redirect("/");
  }

  if (claims?.hasProfile) {
    redirect("/");
  }

  const dbUser = await getCurrentDbUser(userId);
  if (dbUser) {
    redirect("/");
  }

  return (
    <main className="container py-6 flex flex-col ">
      <h1 className="text-2xl font-bold mb-6">Create New Profile</h1>
      <FormContainer action={createProfileAction}>
        <div className="border p-8 rounded-md space-y-4 shadow">
          <div className="grid sm:grid-cols-2 gap-x-4 space-y-4">
            <FormInput
              type="text"
              name="name"
              label="Name"
              placeholder="Enter your name"
            />
            <FormInput
              type="text"
              name="faculty"
              label="Faculty"
              placeholder="Enter your faculty"
            />
            <FormInput
              type="text"
              name="major"
              label="Major"
              placeholder="Enter your major"
            />
            <FormInput
              type="text"
              name="year"
              label="Year"
              placeholder="Enter your year"
            />
          </div>
          <FormText name="bio" label="Your bio" placeholder="Enter your bio" />
          <FormText2
            name="skills"
            label="Your skills: (คั่นด้วยเครื่องหมาย , )"
            placeholder="Enter your skills Ex: React, Next.js, Figma, Python"
          />
          <FormContact />
          <FormBtn text="Create Profile" />
        </div>
      </FormContainer>
    </main>
  );
}
