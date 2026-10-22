"use client";

import React from "react";
import Link from "next/link";
import { Box, ListItemButton, ListItemText, Typography } from "@mui/material";
import { COLORS } from "@/utils/enum";
import { SubModule } from "./types";

interface SidebarSubmenuItemProps {
  sub: SubModule;
  isActive: boolean;
}

const SidebarSubmenuItem = ({ sub, isActive }: SidebarSubmenuItemProps) => {
  return (
    <ListItemButton
      component={Link}
      href={sub.url || "#"}
      sx={{
        py: 0.6,
        px: 1.2,
        borderRadius: "6px",
        color: isActive ? COLORS.sub_active_text : COLORS.sub_text,
        backgroundColor: isActive ? COLORS.sub_active_bg : COLORS.transparent,
        border: isActive ? `1px solid ${COLORS.sub_active_border}` : `1px solid ${COLORS.transparent}`,
        transition: "all 0.15s ease",
        "&:hover": {
          backgroundColor: isActive ? COLORS.sub_active_bg_hover : COLORS.sub_hover_bg,
          color: COLORS.text_primary,
          "& .sub-bullet": {
            backgroundColor: COLORS.primary,
          },
        },
      }}
    >
      <Box
        className="sub-bullet"
        sx={{
          width: 5,
          height: 5,
          borderRadius: "50%",
          backgroundColor: isActive ? COLORS.sub_bullet_active : COLORS.sub_bullet_inactive,
          mr: 1.2,
          flexShrink: 0,
          transition: "all 0.15s ease",
        }}
      />
      <ListItemText
        primary={
          <Typography
            sx={{
              fontSize: "0.785rem",
              fontWeight: isActive ? 600 : 400,
              letterSpacing: "0.01em",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {sub.label}
          </Typography>
        }
      />
    </ListItemButton>
  );
};

export default SidebarSubmenuItem;
