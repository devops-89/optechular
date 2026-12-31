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
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        backgroundColor: "#f8fafc",
      }}
    >
      <Suspense fallback={null}>
        <SidebarWrapper />
      </Suspense>
      {children}
    </Box>
  );
};

export default LayoutIndex;
