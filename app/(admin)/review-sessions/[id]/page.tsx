import React, { use } from "react";

const Session = ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = use(params);

  return <div>Session{id}</div>;
};

export default Session;
