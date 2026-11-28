export type FormActionProps = (
  prevState: any,
  formData: FormData,
) => Promise<{ message: string }>;

export type TabPostProps = {
  status: "OPEN" | "CLOSED";
  postId: string;
};
