"use client";

import React from "react";
import { Box, Typography } from "@mui/material";
import { COLORS } from "@/utils/enum";

const SidebarFooter = () => {
  return (
    <Box
      sx={{
        p: 1.8,
        borderTop: `1px solid ${COLORS.sidebar_divider}`,
        backgroundColor: COLORS.footer_bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Box
          sx={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: COLORS.status_online,
            boxShadow: `0 0 8px ${COLORS.status_online_glow}`,
          }}
        />
        <Typography sx={{ fontSize: "0.72rem", color: COLORS.text_secondary }}>
          System Online
        </Typography>
      </Box>
      <Typography
        sx={{
          fontSize: "0.68rem",
          color: COLORS.badge_text,
          backgroundColor: COLORS.badge_bg,
          px: 0.8,
          py: 0.2,
          borderRadius: "6px",
          border: `1px solid ${COLORS.badge_border}`,
        }}
      >
        v1.0.0
      </Typography>
    </Box>
  );
};

export default SidebarFooter;
