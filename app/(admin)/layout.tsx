import React from "react";
import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";

const AdminLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <div className="flex flex-col flex-1">
      {/* Header */}
      <Header />
      <div className="flex flex-col flex-1 lg:flex-row bg-gray-100">
        {/* Sidebar */}
        <Sidebar />
        <div className="flex justify-center flex-1 lg:justify-start max-w-5xl mx-auto items-start">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
