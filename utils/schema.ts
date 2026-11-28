import { z } from "zod";
import { ContactChannel, RequestStatus, PostType } from "@prisma/client";

export const profileSchema = z.object({
  name: z.string().min(2, "ชื่อต้องมีความยาวอย่างน้อย 2 ตัวอักษร"),
  faculty: z.string().min(1, "กรุณากรอกคณะ"),
  major: z.string().min(1, "กรุณากรอกสาขาวิชา"),
  // แปลงค่าจากฟอร์มที่เป็น String ให้เป็นตัวเลข (Int) อัตโนมัติ
  year: z.coerce
    .number({ error: "ชั้นปีต้องเป็นตัวเลข" })
    .int()
    .min(1, "ชั้นปีต้องอยู่ระหว่าง 1 - 8")
    .max(8, "ชั้นปีต้องอยู่ระหว่าง 1 - 8"),
  bio: z.string().max(300, "แนะนำตัวต้องไม่เกิน 300 ตัวอักษร").optional(),
  // รับค่า String คั่นด้วยลูกน้ำ แล้วแปลงเป็น string[]
  skills: z
    .string()
    .optional()
    .transform((val) =>
      val
        ? val
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
    ),
  contactType: z.enum(ContactChannel, {
    error: "กรุณาเลือกช่องทางติดต่อให้ถูกต้อง",
  }),
  contactValue: z.string().min(1, "กรุณากรอกไอดีหรือเบอร์ติดต่อ"),
});

export const createPostSchema = z.object({
  type: z.enum(["PROJECT", "STUDY"], {
    message: "กรุณาเลือกประเภทโพสต์",
  }),
  title: z.string().min(5, "หัวข้อต้องยาวอย่างน้อย 5 ตัวอักษร"),
  description: z.string().min(10, "รายละเอียดต้องยาวอย่างน้อย 10 ตัวอักษร"),
  courseName: z.string().optional(),
  requiredTags: z
    .string()
    .optional()
    .transform((val) =>
      val
        ? val
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean)
        : [],
    ),
  maxMembers: z.coerce
    .number()
    .int()
    .min(2, "ต้องมีสมาชิกอย่างน้อย 2 คน")
    .max(50, "จำนวนสมาชิกสูงสุดไม่เกิน 50 คน"),
  scheduleNote: z.string().optional(),
  locationOrMode: z.string().min(1, "กรุณาระบุสถานที่หรือรูปแบบการนัด"),
});

// Export Type เผื่อนำไปใช้กับ TypeScript ในหน้าอื่น
export type ProfileFormValues = z.infer<typeof profileSchema>;

export const VatlidateWithZod = (schema: any, data: unknown) => {
  const result = schema.safeParse(data);
  if (!result.success) {
    const errorMessage = result.error.issues.map((err: any) => err.message);
    throw new Error(errorMessage.join(", "));
  }
  return result.data;
};

export const updateStatusSchema = z.object({
  requestId: z.string().min(1),
  status: z.nativeEnum(RequestStatus),
});
