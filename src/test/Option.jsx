import { Check } from "lucide-react";

const Option = ({ color, desc }) => {
  return (
    <span style={{ display: "flex", alignItems: "center", gap: "3px" }}>
      <Check color={color} />
      {desc}
    </span>
  );
};

export default Option;
