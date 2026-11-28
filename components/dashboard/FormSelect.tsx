import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "../ui/label";

type FormSelectProps = {
  name: string;
  text: string;
  id: string;
};

export default function FormSelect({ name, text, id }: FormSelectProps) {
  const items = [
    { label: "Online (Discord / Meet)", value: "Online (Discord / Meet)" },
    { label: "ห้องสมุด (Library)", value: "ห้องสมุด (Library)" },
    { label: "นัดเจอในมหาลัย", value: "นัดเจอในมหาลัย" },
    { label: "ยืดหยุ่น (คุยกันอีกที)", value: "ยืดหยุ่น (คุยกันอีกที)" },
  ];
  return (
    <div className="w-full">
      <div className="w-full">
        <Label htmlFor={name} className="text-sm font-medium">
          {text}
        </Label>
        <Select name={name} id={id}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="เลือกช่องทาง" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
