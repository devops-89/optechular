"use client";
import { Box } from "@mui/material";
import React, { ReactNode, Suspense } from "react";
import Sidebar from "../navigation-panels/Sidebar";
import { usePathname } from "next/navigation";

function SidebarWrapper() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return <Sidebar />;
}

// Layout container
const LayoutIndex = ({ children }: { children: ReactNode }) => {
  return (
    <Box>
      <Suspense fallback={null}>
        <SidebarWrapper />
      </Suspense>
      {children}
    </Box>
  );
};

export default LayoutIndex;
