import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

type FormTextProps = {
  name: string;
  label: string;
  placeholder: string;
  defaultValue?: string;
};

function FormText({ name, label, placeholder, defaultValue }: FormTextProps) {
  return (
    <div>
      <Label className="mb-1" htmlFor={name}>
        {label}
      </Label>
      <Textarea placeholder={placeholder} rows={5} name={name} />
    </div>
  );
}
export default FormText;

export function FormText2({
  name,
  label,
  placeholder,
  defaultValue,
}: FormTextProps) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <Textarea required placeholder={placeholder} rows={5} name={name} />
    </div>
  );
}
