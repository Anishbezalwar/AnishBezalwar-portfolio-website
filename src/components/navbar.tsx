"use client";

import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem, ProductItem } from "./ui/navbar-menu";
import { cn } from "../utils/cn";
import Link from "next/link";
import { h1 } from "framer-motion/client";

function Navbar({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);
<h1 className="text-2xl text-center">Anish Bezalwar</h1>
  return (
    <div
      className={cn(
        "fixed top-10 inset-x-0 max-w-2xl mx-auto z-50",
        className
      )}
    >
      <Menu setActive={setActive}>
        <Link href="/">
          
            <MenuItem
              setActive={setActive}
              active={active}
              item="Home"
            >
                </MenuItem>
             </Link>
                        <MenuItem
              setActive={setActive}
              active={active}
              item="Our courses"
            >
                <div className="flex flex-col space-y-4">
                <HoveredLink href="/web-dev"> All Courses</HoveredLink>
                
                
                <HoveredLink href="/web-dev"> Basic Music Theory</HoveredLink>
            
                
                <HoveredLink href="/web-dev"> Advanced Composition</HoveredLink>
                
                
                <HoveredLink href="/web-dev"> Music Production</HoveredLink>
                </div>
              
            </MenuItem>

       <Link href={"/Contact"}>
       
        <MenuItem
              setActive={setActive}
              active={active}
              item="Contact Us"
            >
 <HoveredLink href="/">Contact Details</HoveredLink>
            </MenuItem>
       </Link>     
       
      </Menu>
    </div>
  );
}

export default Navbar;