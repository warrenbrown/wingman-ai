import React from "react";
import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import InitUser from "@/components/InitUser";

const AdminLayout = async ({
  children,
}: Readonly<{ children: React.ReactNode }>) => {
  const { userId } = await auth();

  if (!userId) redirect("/pricing");
  return (
    <div className="flex flex-col flex-1">
      {/* Header */}
      <Header />
      <div className="flex flex-col flex-1 lg:flex-row bg-gray-100">
        {/* Sidebar */}
        <Sidebar />
        <div className="flex justify-center flex-1 lg:justify-start max-w-5xl mx-auto items-start">
          <InitUser />
          {children}
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
