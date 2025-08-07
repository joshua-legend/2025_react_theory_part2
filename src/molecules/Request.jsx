import Caption from "../atom/Caption";

const Request = ({ time, requester }) => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <Caption color={"gray"} contents={"Requested at:"} />
      <Caption color={"black"} contents={time} />
      <Caption color={"gray"} contents={"by"} />
      <Caption color={"black"} contents={requester} />
    </div>
  );
};

export default Request;
