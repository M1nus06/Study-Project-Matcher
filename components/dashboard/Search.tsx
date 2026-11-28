import { Input } from "../ui/input";

export default function Search({
  name,
  type,
  placeholder,
  className,
}: {
  name: string;
  type: string;
  placeholder: string;
  className?: string;
}) {
  return (
    <div className="flex flex-col items-center">
      <Input
        name={name}
        type={type}
        className={className}
        placeholder={placeholder}
      />
    </div>
  );
}
