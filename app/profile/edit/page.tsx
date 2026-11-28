import Link from "next/link";
import { redirect } from "next/navigation";
import FormBtn from "@/components/form/FormBtn";
import FormContact from "@/components/form/FormContact";
import FormContainer from "@/components/form/FormContainer";
import FormInput from "@/components/form/FormInput";
import FormText, { FormText2 } from "@/components/form/FormText";
import { buttonVariants } from "@/components/ui/button";
import { fetchMyProfileAction, updateProfileAction } from "@/action/action";
import { cn } from "@/lib/utils";

export const instant = false;

export default async function EditProfilePage() {
  const { profile } = await fetchMyProfileAction();

  if (!profile) {
    redirect("/profile/create");
  }

  const record = profile as Record<string, unknown>;
  const contactType =
    typeof record.contactType === "string" ? record.contactType : undefined;
  const contactValue =
    typeof record.contactValue === "string" ? record.contactValue : "";
  const name = typeof record.name === "string" ? record.name : "";
  const faculty = typeof record.faculty === "string" ? record.faculty : "";
  const major = typeof record.major === "string" ? record.major : "";
  const year = typeof record.year === "string" ? record.year : "";
  const bio = typeof record.bio === "string" ? record.bio : "";
  const skills = Array.isArray(record.skills) ? record.skills.join(", ") : "";

  return (
    <main className="container py-6 flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Edit Profile</h1>
        <Link
          href="/profile"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
        >
          Back to Profile
        </Link>
      </div>

      <FormContainer action={updateProfileAction}>
        <div className="border p-8 rounded-md space-y-4 shadow">
          <div className="grid sm:grid-cols-2 gap-x-4 space-y-4">
            <FormInput
              type="text"
              name="name"
              label="Name"
              placeholder="Enter your name"
              defaultValue={name}
            />
            <FormInput
              type="text"
              name="faculty"
              label="Faculty"
              placeholder="Enter your faculty"
              defaultValue={faculty}
            />
            <FormInput
              type="text"
              name="major"
              label="Major"
              placeholder="Enter your major"
              defaultValue={major}
            />
            <FormInput
              type="text"
              name="year"
              label="Year"
              placeholder="Enter your year"
              defaultValue={year}
            />
          </div>

          <FormText
            name="bio"
            label="Your bio"
            placeholder="Enter your bio"
            defaultValue={bio}
          />

          <FormText2
            name="skills"
            label="Your skills: (คั่นด้วยเครื่องหมาย , )"
            placeholder="Enter your skills Ex: React, Next.js, Figma, Python"
            defaultValue={skills}
          />

          <FormContact defaultType={contactType} defaultValue={contactValue} />

          <FormBtn text="Save Changes" />
        </div>
      </FormContainer>
    </main>
  );
}
