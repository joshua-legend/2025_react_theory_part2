import PartnerInfo from "../molecules/PartnerInfo";
import Request from "../molecules/Request";
import TypeButtons from "../molecules/TypeButtons";

const Partner = ({ number, src, name, requester, time }) => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "20px", border: "1px solid grey" }}>
      <PartnerInfo number={number} src={src} name={name} />
      <TypeButtons />
      <Request requester={requester} time={time} />
    </div>
  );
};

export default Partner;
