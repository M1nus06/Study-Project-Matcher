import { Input } from "../ui/input";
import { Label } from "../ui/label";

type FormInputProps = {
  name: string;
  label: string;
  type: string;
  placeholder?: string;
  defaultValue?: string;
};

export default function FormInput({
  name,
  label,
  type,
  placeholder,
  defaultValue,
}: FormInputProps) {
  return (
    <div>
      <Label className="" htmlFor={name}>
        {label}
      </Label>
      <Input
        className="mt-1"
        type={type}
        name={name}
        placeholder={placeholder}
      />
    </div>
  );
}
