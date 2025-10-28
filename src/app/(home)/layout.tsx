import LOGO from "@/components/LOGO";
import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";

import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <nav className="flex items-center justify-between max-w-7xl mx-auto py-2 ">
        <LOGO />
        <div className="flex items-center">
          <Link href={"/playGround"}>
            <Button variant={"link"}>playGround</Button>
          </Link>
          <UserButton />
        </div>
      </nav>
      <div className="flex justify-center">{children}</div>
    </div>
  );
};

export default Layout;
