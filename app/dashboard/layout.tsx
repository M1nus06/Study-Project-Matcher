import NavMain from "@/components/layout/NavMain";

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <NavMain />
      {children}
    </div>
  );
}
