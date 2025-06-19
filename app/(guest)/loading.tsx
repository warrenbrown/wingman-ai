import Avatar from "@/components/Avatar";

const Loading = () => {
  return (
    <div className="flex p-10  justify-center h-screen w-full">
      <Avatar seed="Avery" className="h-24 w-24 animate-spin" />
    </div>
  );
};

export default Loading;
