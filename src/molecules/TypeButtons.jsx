import PillButton from "../atom/PillButton";

const TypeButtons = () => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <PillButton content={"Account Type"} />
      <PillButton content={"Grade"} />
    </div>
  );
};

export default TypeButtons;
