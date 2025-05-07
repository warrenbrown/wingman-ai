import { Loader2 } from "lucide-react";
import React from "react";

const Loading = () => {
  return (
    <div className="flex items-center justify-center pb-20  h-screen w-full">
      <Loader2 className="h-24 w-24  text-red-600 animate-spin" />
    </div>
  );
};

export default Loading;
