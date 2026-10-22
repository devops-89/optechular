"use client";

import React, { useState, useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";
import { Box, Card, Typography, List } from "@mui/material";
import { SIDEBAR_LINKS } from "@/utils/constant";
import { COLORS } from "@/utils/enum";
import { SidebarLinkItem } from "./sidebar/types";
import SidebarHeader from "./sidebar/SidebarHeader";
import SidebarSearch from "./sidebar/SidebarSearch";
import SidebarNavItem from "./sidebar/SidebarNavItem";
import SidebarFooter from "./sidebar/SidebarFooter";

const Sidebar = () => {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState("");

  // Automatically expand parent menus whose submodules match current route
  useEffect(() => {
    if (!pathname) return;
    const initialOpens: Record<string, boolean> = {};

    SIDEBAR_LINKS.forEach((item: SidebarLinkItem) => {
      if (item.subModules && item.subModules.length > 0) {
        const hasMatchingChild = item.subModules.some(
          (sub) => sub.url && (pathname === sub.url || pathname.startsWith(sub.url + "/"))
        );
        if (hasMatchingChild) {
          initialOpens[item.label] = true;
        }
      }
    });

    if (Object.keys(initialOpens).length > 0) {
      setOpenMenus((prev) => ({ ...prev, ...initialOpens }));
    }
  }, [pathname]);

  // Toggle dropdown menu expansion
  const handleToggle = (label: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  // Filter links based on search query
  const filteredLinks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return SIDEBAR_LINKS;

    return SIDEBAR_LINKS.filter((item: SidebarLinkItem) => {
      const matchParent = item.label.toLowerCase().includes(query);
      const matchChild = item.subModules?.some(
        (sub) => sub.label && sub.label.toLowerCase().includes(query)
      );
      return matchParent || matchChild;
    });
  }, [searchQuery]);

  return (
    <Box component="aside" sx={{ userSelect: "none" }}>
      <Card
        elevation={0}
        sx={{
          width: 250,
          height: "calc(100vh - 24px)",
          position: "fixed",
          left: 12,
          top: 12,
          bottom: 12,
          zIndex: 1200,
          display: "flex",
          flexDirection: "column",
          borderRadius: "14px",
          backgroundColor: COLORS.sidebar_bg,
          border: `1px solid ${COLORS.sidebar_border}`,
          boxShadow: `0 4px 20px -2px ${COLORS.sidebar_shadow}`,
          color: COLORS.text_primary,
          overflow: "hidden",
        }}
      >
        {/* Brand Header */}
        <SidebarHeader />

        {/* Search / Filter Input */}
        <SidebarSearch
          value={searchQuery}
          onChange={setSearchQuery}
          onClear={() => setSearchQuery("")}
        />

        {/* Navigation Links Scrollable Area */}
        <Box
          sx={{
            flex: 1,
            overflowY: "auto",
            overflowX: "hidden",
            px: 1.2,
            py: 0.8,
            "&::-webkit-scrollbar": {
              width: "5px",
            },
            "&::-webkit-scrollbar-track": {
              background: COLORS.transparent,
            },
            "&::-webkit-scrollbar-thumb": {
              background: COLORS.scrollbar_thumb,
              borderRadius: "10px",
            },
            "&::-webkit-scrollbar-thumb:hover": {
              background: COLORS.scrollbar_thumb_hover,
            },
          }}
        >
          <List disablePadding sx={{ display: "flex", flexDirection: "column", gap: 0.3 }}>
            {filteredLinks.length === 0 ? (
              <Box sx={{ py: 4, textAlign: "center" }}>
                <Typography sx={{ color: COLORS.text_dim, fontSize: "0.8rem" }}>
                  No matching links
                </Typography>
              </Box>
            ) : (
              filteredLinks.map((item: SidebarLinkItem, index: number) => {
                const isOpen = Boolean(
                  openMenus[item.label] ||
                    (searchQuery && item.subModules && item.subModules.length > 0)
                );

                return (
                  <SidebarNavItem
                    key={`menu-${item.label}-${index}`}
                    item={item}
                    isOpen={isOpen}
                    onToggle={() => handleToggle(item.label)}
                    pathname={pathname}
                  />
                );
              })
            )}
          </List>
        </Box>

        {/* Footer Status Bar */}
        <SidebarFooter />
      </Card>
    </Box>
  );
};

export default Sidebar;
