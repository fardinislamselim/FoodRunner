import React from "react";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <main className="flex justify-center items-center h-screen w-full bg-gray-100">
      <Outlet></Outlet>
    </main>
  );
};

export default AuthLayout;
