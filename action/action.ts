"use server";

import db from "@/lib/db";
import {
  createPostSchema,
  profileSchema,
  VatlidateWithZod,
} from "@/utils/schema";
import { clerkClient, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import {
  RequestStatus,
  PostStatus,
  PostType,
  ContactChannel,
} from "@prisma/client";
import { revalidatePath } from "next/cache";

const getAuthUser = async () => {
  const user = await currentUser();

  if (!user) throw new Error("You must LogIn");
  if (!user.privateMetadata.hasProfile) redirect("/profile/create");
  return user;
};

const renderError = (error: unknown): { message: string } => {
  return {
    message: error instanceof Error ? error.message : "An error!!!",
  };
};

export const getCurrentDbUser = async (clerkUserId: string) => {
  return db.user.findUnique({
    where: { clerkId: clerkUserId },
    select: { id: true },
  });
};

const matchesCaseInsensitive = (
  value: unknown,
  queryLower: string,
): boolean => {
  if (!queryLower) return true;
  if (typeof value === "string") {
    return value.toLowerCase().includes(queryLower);
  }
  if (Array.isArray(value)) {
    return value.some((item) => matchesCaseInsensitive(item, queryLower));
  }
  return false;
};

// 1. ปรับปรุง: สร้าง User ใน DB พร้อมกับอัปเดต Clerk Metadata พร้อมกัน
export const createProfileAction = async (
  prevState: any,
  formData: FormData,
) => {
  try {
    const user = await currentUser();
    if (!user) throw new Error("Please LogIn.");
    const rawData = Object.fromEntries(formData);
    const rawSkills = rawData.skills;

    const skillsArray =
      typeof rawSkills === "string"
        ? rawSkills
            .split(",")
            .map((skill) => skill.trim())
            .filter((skill) => skill !== "")
        : [];

    const validateField = VatlidateWithZod(profileSchema, rawData);
    const client = await clerkClient();

    await Promise.all([
      db.user.create({
        data: {
          skills: skillsArray,
          clerkId: user.id,
          email: user.emailAddresses[0].emailAddress,
          ...validateField,
        },
      }),
      client.users.updateUserMetadata(user.id, {
        privateMetadata: {
          hasProfile: true,
        },
      }),
    ]);
  } catch (error) {
    return renderError(error);
  }
  redirect("/dashboard");
};

export const createPostAction = async (prevState: any, formData: FormData) => {
  try {
    const user = await getAuthUser();
    const rawData = Object.fromEntries(formData);
    const validatePost = VatlidateWithZod(createPostSchema, rawData);

    // ใช้ connect ผ่าน clerkId ตรงๆ ลดการ query หา dbUser.id ไปได้ 1 รอบเต็มๆ
    await db.post.create({
      data: {
        author: {
          connect: { clerkId: user.id },
        },
        ...validatePost,
      },
    });
  } catch (error) {
    return renderError(error);
  }
  redirect("/dashboard");
};

export const fetchPostAction = async (searchQuery = "") => {
  const user = await getAuthUser();

  try {
    const q = searchQuery.trim();
    const queryLower = q.toLowerCase();
    const upperQ = q.toUpperCase();
    const matchedType =
      upperQ === "STUDY" || upperQ === "PROJECT" ? upperQ : undefined;

    const posts = await db.post.findMany({
      where: {
        author: { clerkId: user.id },
        ...(q
          ? {
              OR: [
                { title: { contains: q, mode: "insensitive" } },
                { description: { contains: q, mode: "insensitive" } },
                { courseName: { contains: q, mode: "insensitive" } },
                { locationOrMode: { contains: q, mode: "insensitive" } },
                ...(matchedType ? [{ type: matchedType as PostType }] : []),
              ],
            }
          : {}),
      },
      include: {
        joinRequests: {
          include: { user: true },
          orderBy: { createdAt: "desc" },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const filteredPosts = q
      ? posts.filter((post) => {
          const record = post as Record<string, unknown>;
          return (
            matchesCaseInsensitive(record.title, queryLower) ||
            matchesCaseInsensitive(record.description, queryLower) ||
            matchesCaseInsensitive(record.courseName, queryLower) ||
            matchesCaseInsensitive(record.locationOrMode, queryLower) ||
            matchesCaseInsensitive(record.type, queryLower) ||
            matchesCaseInsensitive(record.requiredTags, queryLower) ||
            matchesCaseInsensitive(record.tags, queryLower)
          );
        })
      : posts;

    return { posts: filteredPosts };
  } catch (error) {
    console.error("getMyPosts error:", error);
    return { posts: [] };
  }
};

// 2. ปรับปรุง: ดึงข้อมูล dbUser และ post พร้อมกัน
export const requestAction = async (
  prevState: { success?: boolean; message: string },
  formData: FormData,
): Promise<{ success: boolean; message: string }> => {
  const clerkUser = await getAuthUser();

  try {
    const postId = String(formData.get("postId") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!postId) {
      return { success: false, message: "ไม่พบข้อมูลโพสต์" };
    }
    if (message.length < 2) {
      return { success: false, message: "กรุณากรอกข้อความก่อนส่งคำขอ" };
    }

    const [dbUser, post] = await Promise.all([
      getCurrentDbUser(clerkUser.id),
      db.post.findUnique({
        where: { id: postId },
        select: {
          id: true,
          authorId: true,
          status: true,
          currentMembers: true,
          maxMembers: true,
        },
      }),
    ]);

    if (!dbUser) {
      return { success: false, message: "ไม่พบโปรไฟล์ผู้ใช้ในระบบ" };
    }
    if (!post) {
      return { success: false, message: "ไม่พบโพสต์นี้" };
    }
    if (post.authorId === dbUser.id) {
      return {
        success: false,
        message: "ไม่สามารถขอเข้าร่วมโพสต์ของตัวเองได้",
      };
    }
    if (post.status !== "OPEN" || post.currentMembers >= post.maxMembers) {
      return {
        success: false,
        message: "โพสต์นี้ปิดรับสมัครหรือสมาชิกเต็มแล้ว",
      };
    }

    const existing = await db.joinRequest.findFirst({
      where: {
        postId,
        userId: dbUser.id,
        status: { in: ["PENDING", "APPROVED"] },
      },
      select: { id: true, status: true },
    });

    if (existing) {
      return { success: false, message: "คุณส่งคำขอเข้าร่วมโพสต์นี้ไปแล้ว" };
    }

    await db.joinRequest.create({
      data: {
        postId,
        userId: dbUser.id,
        message,
        status: "PENDING",
      },
    });

    revalidatePath("/", "layout");
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/notifications");

    return { success: true, message: "ส่งคำขอเข้าร่วมสำเร็จแล้ว" };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "เกิดข้อผิดพลาดในการส่งคำขอ",
    };
  }
};

// 3. ปรับปรุง: อัปเดตสถานะคำขอและจำนวนสมาชิกใน Post พร้อมกันใน Transaction
export const reviewJoinRequestAction = async (
  requestId: string,
  decision: "APPROVED" | "REJECTED",
) => {
  const clerkUser = await getAuthUser();

  try {
    const dbUser = await getCurrentDbUser(clerkUser.id);
    if (!dbUser) {
      throw new Error("ไม่พบโปรไฟล์ผู้ใช้ในระบบ");
    }

    await db.$transaction(async (tx) => {
      const joinRequest = await tx.joinRequest.findUnique({
        where: { id: requestId },
        include: {
          post: {
            select: {
              id: true,
              authorId: true,
              currentMembers: true,
              maxMembers: true,
              status: true,
            },
          },
        },
      });

      if (!joinRequest) {
        throw new Error("ไม่พบคำขอเข้าร่วมนี้");
      }
      if (joinRequest.post.authorId !== dbUser.id) {
        throw new Error("คุณไม่มีสิทธิ์จัดการคำขอของโพสต์นี้");
      }
      if (joinRequest.status !== "PENDING") {
        throw new Error("คำขอนี้ถูกดำเนินการไปแล้ว");
      }

      if (decision === "APPROVED") {
        if (joinRequest.post.currentMembers >= joinRequest.post.maxMembers) {
          throw new Error("จำนวนสมาชิกเต็มแล้ว");
        }

        const nextMembers = joinRequest.post.currentMembers + 1;

        await Promise.all([
          tx.joinRequest.update({
            where: { id: requestId },
            data: { status: "APPROVED" },
          }),
          tx.post.update({
            where: { id: joinRequest.post.id },
            data: {
              currentMembers: { increment: 1 },
              ...(nextMembers >= joinRequest.post.maxMembers
                ? { status: "CLOSED" }
                : {}),
            },
          }),
        ]);
      } else {
        await tx.joinRequest.update({
          where: { id: requestId },
          data: { status: "REJECTED" },
        });
      }
    });

    revalidatePath("/", "layout");
    revalidatePath("/dashboard");
    revalidatePath("/notifications");
    revalidatePath("/dashboard/notifications");

    return {
      success: true,
      message:
        decision === "APPROVED"
          ? "รับสมาชิกเข้าทีมเรียบร้อยแล้ว"
          : "ปฏิเสธคำขอเรียบร้อยแล้ว",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "เกิดข้อผิดพลาดในการอัปเดตคำขอ",
    };
  }
};

export async function updateRequesstStatus(
  requestId: string,
  status: RequestStatus,
) {
  return db.joinRequest.update({
    where: { id: requestId },
    data: { status },
  });
}

// 4. ปรับปรุง: ดึงข้อมูล dbUser และ post พร้อมกัน
export const togglePostStatusAction = async (
  postId: string,
  currentStatus: "OPEN" | "CLOSED",
) => {
  const clerkUser = await getAuthUser();

  try {
    if (!postId) {
      throw new Error("ไม่พบข้อมูลโพสต์");
    }

    const [dbUser, post] = await Promise.all([
      getCurrentDbUser(clerkUser.id),
      db.post.findUnique({
        where: { id: postId },
        select: {
          id: true,
          authorId: true,
          currentMembers: true,
          maxMembers: true,
        },
      }),
    ]);

    if (!dbUser) {
      throw new Error("ไม่พบโปรไฟล์ผู้ใช้ในระบบ");
    }
    if (!post) {
      throw new Error("ไม่พบประกาศนี้");
    }
    if (post.authorId !== dbUser.id) {
      throw new Error("คุณไม่มีสิทธิ์เปลี่ยนสถานะโพสต์นี้");
    }

    const nextStatus = currentStatus === "OPEN" ? "CLOSED" : "OPEN";

    if (nextStatus === "OPEN" && post.currentMembers >= post.maxMembers) {
      throw new Error("จำนวนสมาชิกเต็มแล้ว ไม่สามารถเปิดรับเพิ่มได้");
    }

    await db.post.update({
      where: { id: postId },
      data: { status: nextStatus },
    });

    revalidatePath("/dashboard");
    revalidatePath("/");

    return {
      success: true,
      message:
        nextStatus === "CLOSED"
          ? "ปิดรับสมัครโพสต์เรียบร้อยแล้ว"
          : "เปิดรับสมัครโพสต์อีกครั้งแล้ว",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "เกิดข้อผิดพลาดในการเปลี่ยนสถานะ",
    };
  }
};

export const fetchMyRequestsAction = async (searchQuery = "") => {
  const clerkUser = await getAuthUser();

  try {
    const q = searchQuery.trim();
    const queryLower = q.toLowerCase();

    const requests = await db.joinRequest.findMany({
      where: {
        user: {
          clerkId: clerkUser.id,
        },
        ...(q
          ? {
              OR: [
                { message: { contains: q, mode: "insensitive" } },
                {
                  post: {
                    is: {
                      OR: [
                        { title: { contains: q, mode: "insensitive" } },
                        { description: { contains: q, mode: "insensitive" } },
                        { courseName: { contains: q, mode: "insensitive" } },
                      ],
                    },
                  },
                },
              ],
            }
          : {}),
      },
      include: {
        post: {
          include: {
            author: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const filteredRequests = q
      ? requests.filter((req) => {
          const postRecord = (req.post ?? {}) as Record<string, unknown>;
          return (
            matchesCaseInsensitive(req.message, queryLower) ||
            matchesCaseInsensitive(req.status, queryLower) ||
            matchesCaseInsensitive(postRecord.title, queryLower) ||
            matchesCaseInsensitive(postRecord.description, queryLower) ||
            matchesCaseInsensitive(postRecord.courseName, queryLower) ||
            matchesCaseInsensitive(postRecord.locationOrMode, queryLower) ||
            matchesCaseInsensitive(postRecord.type, queryLower)
          );
        })
      : requests;

    return { requests: filteredRequests };
  } catch (error) {
    console.error("fetchMyRequestsAction error:", error);
    return { requests: [] };
  }
};

interface FetchFeedParams {
  search?: string;
  type?: PostType | "ALL";
  onlyOpen?: boolean;
}

export const fetchFeedPostsAction = async (params?: FetchFeedParams) => {
  try {
    const clerkUser = await currentUser();

    let currentDbUserId: string | null = null;
    if (clerkUser) {
      const dbUser = await getCurrentDbUser(clerkUser.id);
      currentDbUserId = dbUser?.id ?? null;
    }

    const search = params?.search?.trim() || "";
    const type = params?.type;
    const onlyOpen = params?.onlyOpen ?? false;

    const posts = await db.post.findMany({
      where: {
        ...(onlyOpen ? { status: PostStatus.OPEN } : {}),
        ...(type && type !== "ALL" ? { type } : {}),
        ...(search
          ? {
              OR: [
                { title: { contains: search, mode: "insensitive" } },
                { description: { contains: search, mode: "insensitive" } },
                { courseName: { contains: search, mode: "insensitive" } },
                { locationOrMode: { contains: search, mode: "insensitive" } },
                { requiredTags: { has: search } },
              ],
            }
          : {}),
      },
      include: {
        author: {
          select: {
            id: true,
            clerkId: true,
          },
        },
        joinRequests: currentDbUserId
          ? {
              where: { userId: currentDbUserId },
              select: { id: true, status: true },
            }
          : false,
        _count: {
          select: {
            joinRequests: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const formattedPosts = posts.map((post) => ({
      ...post,
      isOwnPost: currentDbUserId ? post.authorId === currentDbUserId : false,
      alreadyRequested: Array.isArray(post.joinRequests)
        ? post.joinRequests.length > 0
        : false,
    }));

    return { posts: formattedPosts };
  } catch (error) {
    console.error("fetchFeedPostsAction error:", error);
    return { posts: [] };
  }
};

export const fetchIncomingRequestsAction = async () => {
  const clerkUser = await getAuthUser();

  try {
    // Query ผ่าน relation author.clerkId โดยตรง ลดการ query หา dbUser ไป 1 รอบ
    const requests = await db.joinRequest.findMany({
      where: {
        post: {
          author: {
            clerkId: clerkUser.id,
          },
        },
      },
      include: {
        user: true,
        post: {
          select: {
            id: true,
            title: true,
            type: true,
            status: true,
            currentMembers: true,
            maxMembers: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return { requests };
  } catch (error) {
    console.error("fetchIncomingRequestsAction error:", error);
    return { requests: [] };
  }
};

// 5. เพิ่มเติม (แนะนำ): รวมข้อมูลหน้า Dashboard ด้วย Promise.all เพื่อดึงข้อมูลทั้งหมดในครั้งเดียว
export const fetchDashboardOverviewAction = async (searchQuery = "") => {
  const [myPostsRes, myRequestsRes, incomingRequestsRes] = await Promise.all([
    fetchPostAction(searchQuery),
    fetchMyRequestsAction(searchQuery),
    fetchIncomingRequestsAction(),
  ]);

  return {
    posts: myPostsRes.posts,
    myRequests: myRequestsRes.requests,
    incomingRequests: incomingRequestsRes.requests,
  };
};

export const fetchApplicantProfileAction = async (userId: string) => {
  try {
    const profile = await db.user.findUnique({
      where: { id: userId },
      include: {
        posts: {
          orderBy: { createdAt: "desc" },
        },
        joinRequests: {
          include: {
            post: {
              select: {
                title: true,
                type: true,
              },
            },
          },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    return { profile };
  } catch (error) {
    console.error("fetchApplicantProfileAction error:", error);
    return { profile: null };
  }
};

export const fetchMyProfileAction = async () => {
  const clerkUser = await getAuthUser();

  try {
    const profile = await db.user.findUnique({
      where: { clerkId: clerkUser.id },
      include: {
        posts: {
          orderBy: { createdAt: "desc" },
        },
        joinRequests: {
          include: {
            post: {
              select: {
                title: true,
                type: true,
              },
            },
          },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    return { profile };
  } catch (error) {
    console.error("fetchMyProfileAction error:", error);
    return { profile: null };
  }
};

export const updateProfileAction = async (
  prevState: { success?: boolean; message: string },
  formData: FormData,
): Promise<{ success: boolean; message: string }> => {
  const clerkUser = await getAuthUser();

  try {
    const name = String(formData.get("name") || "").trim();
    const faculty = String(formData.get("faculty") || "").trim();
    const major = String(formData.get("major") || "").trim();
    const year = Number(formData.get("year") || 1);
    const bio = String(formData.get("bio") || "").trim();
    const skillsRaw = String(formData.get("skills") || "").trim();
    const contactType = String(formData.get("contactType") || "").trim();
    const contactValue = String(formData.get("contactValue") || "").trim();

    if (!name) {
      return { success: false, message: "กรุณากรอกชื่อของคุณ" };
    }

    const skills = skillsRaw
      ? skillsRaw
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      : [];

    await db.user.update({
      where: { clerkId: clerkUser.id },
      data: {
        name,
        faculty,
        major,
        year,
        bio,
        skills,
        ...(contactType ? { contactType: contactType as ContactChannel } : {}),
        contactValue,
      },
    });

    revalidatePath("/profile");
    revalidatePath("/profile/edit");
    revalidatePath("/dashboard");
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "เกิดข้อผิดพลาดในการแก้ไขโปรไฟล์",
    };
  }
  redirect("/profile");
};

export const fetchPostByIdAction = async (postId: string) => {
  try {
    const post = await db.post.findUnique({
      where: { id: postId },
      include: {
        author: true,
        joinRequests: {
          where: { status: "APPROVED" },
          include: {
            user: true,
          },
        },
      },
    });

    return { post };
  } catch (error) {
    console.error("fetchPostByIdAction error:", error);
    return { post: null };
  }
};

export const fetchPendingRequestCountAction = async (): Promise<number> => {
  const user = await currentUser();
  if (!user) {
    return 0;
  }

  try {
    // นับผ่าน relation author.clerkId โดยตรง ลดการ query หา dbUser ไป 1 รอบ
    const count = await db.joinRequest.count({
      where: {
        status: "PENDING",
        post: {
          author: {
            clerkId: user.id,
          },
        },
      },
    });

    return count;
  } catch (error) {
    console.error("fetchPendingRequestCountAction error:", error);
    return 0;
  }
};

// 6. ปรับปรุง: ดึงข้อมูล dbUser และ existing request พร้อมกัน
export const dismissRejectedRequestAction = async (requestId: string) => {
  const clerkUser = await getAuthUser();

  try {
    const [dbUser, existing] = await Promise.all([
      getCurrentDbUser(clerkUser.id),
      db.joinRequest.findUnique({
        where: { id: requestId },
        select: { id: true, userId: true, status: true },
      }),
    ]);

    if (!dbUser) {
      throw new Error("ไม่พบโปรไฟล์ผู้ใช้ในระบบ");
    }
    if (!existing) {
      throw new Error("ไม่พบรายการคำขอนี้");
    }
    if (existing.userId !== dbUser.id) {
      throw new Error("คุณไม่มีสิทธิ์จัดการคำขอนี้");
    }
    if (existing.status !== "REJECTED") {
      throw new Error("สามารถกดตกลงเพื่อลบได้เฉพาะคำขอที่ถูกปฏิเสธเท่านั้น");
    }

    await db.joinRequest.delete({
      where: { id: requestId },
    });

    revalidatePath("/dashboard");
    revalidatePath("/");

    return {
      success: true,
      message: "รับทราบการปฏิเสธแล้ว สามารถส่งคำขอใหม่ได้",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "เกิดข้อผิดพลาดในการดำเนินการ",
    };
  }
};

// 7. ปรับปรุง: ดึงข้อมูล dbUser และ post พร้อมกัน
export const deletePostAction = async (postId: string) => {
  const clerkUser = await getAuthUser();

  try {
    const [dbUser, post] = await Promise.all([
      getCurrentDbUser(clerkUser.id),
      db.post.findUnique({
        where: { id: postId },
        select: { id: true, authorId: true },
      }),
    ]);

    if (!dbUser) {
      throw new Error("ไม่พบโปรไฟล์ผู้ใช้ในระบบ");
    }
    if (!post) {
      throw new Error("ไม่พบโพสต์นี้ในระบบ");
    }
    if (post.authorId !== dbUser.id) {
      throw new Error("คุณไม่มีสิทธิ์ลบโพสต์นี้");
    }

    await db.$transaction(async (tx) => {
      await tx.joinRequest.deleteMany({
        where: { postId },
      });

      await tx.post.delete({
        where: { id: postId },
      });
    });

    revalidatePath("/", "layout");
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/notifications");
    revalidatePath("/profile");

    return {
      success: true,
      message: "ลบโพสต์เรียบร้อยแล้ว",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "เกิดข้อผิดพลาดในการลบโพสต์",
    };
  }
};