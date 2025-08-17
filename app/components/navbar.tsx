import { OrganizationSwitcher, UserButton } from "@clerk/nextjs";
import React from "react";

export const Navbar = () => {
  return (
    <nav className="flex items-center justify-between p-4">
      <h1 className="font-bold text-2xl">Blog Application</h1>
      <div className="flex items-center justify-between gap-4">
        <OrganizationSwitcher afterSelectOrganizationUrl='/org/:slug' />
        <UserButton />
      </div>
    </nav>
  );
};
