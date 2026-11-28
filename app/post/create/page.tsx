import FormSelect from "@/components/dashboard/FormSelect";
import SelectType from "@/components/dashboard/SelectType";
import FormBtn from "@/components/form/FormBtn";
import FormContainer from "@/components/form/FormContainer";
import FormInput from "@/components/form/FormInput";
import FormText, { FormText2 } from "@/components/form/FormText";
import { createPostAction } from "@/action/action";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const instant = false;

export default async function CreatePost() {
  const user = await currentUser();
  if (!user?.privateMetadata.hasProfile) redirect("/");
  return (
    <main className="container py-6 flex flex-col ">
      <h1 className="text-2xl font-bold mb-6">Create New Post</h1>
      <div></div>
      <div className="flex justify-end mb-2">
        <Button variant="outline" size="sm">
          <Link href="/dashboard" className="inline-flex items-center gap-1.5">
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </Link>
        </Button>
      </div>
      <FormContainer action={createPostAction}>
        <div className="border p-8 rounded-md space-y-4 shadow">
          <div className="grid sm:grid-cols-2 gap-x-4 space-y-4">
            <FormInput
              type="text"
              name="title"
              label="Title"
              placeholder="Title"
            />
            <FormInput
              type="text"
              name="courseName"
              label="CourseName (Optional)"
              placeholder="CourseName"
            />
            <FormInput
              type="text"
              name="requiredTags"
              label="Required skills (คั่นด้วยเครื่องหมาย , )"
              placeholder="skills Ex: React, Next.js, Figma, Python"
            />
            <FormInput
              type="number"
              name="maxMembers"
              label="Maxmembers"
              placeholder="Max team members"
            />
            <SelectType />
          </div>
          <div className="grid grid-cols-2 gap-4 ">
            <FormSelect
              text="สถานที่ / รูปแบบการนัด"
              name="locationOrMode"
              id="locationOrMode"
            />
            <FormInput
              type="text"
              name="scheduleNote"
              label="ช่วงเวลาที่สะดวก (ไม่บังคับ)"
              placeholder="เช่น ช่วงหลังเลิกเรียน หรือ เสาร์-อาทิตย์"
            />
          </div>
          <FormText
            name="description"
            label="Description"
            placeholder="Description"
          />
          <FormBtn text="Create Post" />
        </div>
      </FormContainer>
    </main>
  );
}
