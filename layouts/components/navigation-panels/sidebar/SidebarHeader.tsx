"use client";

import React from "react";
import { Box, Typography } from "@mui/material";
import { ShieldRounded } from "@mui/icons-material";
import { COLORS } from "@/utils/enum";

const SidebarHeader = () => {
  return (
    <Box
      sx={{
        px: 2.2,
        pt: 2.2,
        pb: 1.8,
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        borderBottom: `1px solid ${COLORS.sidebar_divider}`,
      }}
    >
      <Box
        sx={{
          width: 36,
          height: 36,
          borderRadius: "10px",
          backgroundColor: COLORS.primary,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 2px 8px ${COLORS.brand_glow}`,
          flexShrink: 0,
        }}
      >
        <ShieldRounded sx={{ color: COLORS.white, fontSize: 20 }} />
      </Box>
      <Box sx={{ overflow: "hidden" }}>
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 700,
            fontSize: "0.98rem",
            letterSpacing: "0.02em",
            color: COLORS.text_primary,
            lineHeight: 1.2,
          }}
        >
          OPTECHULAR
        </Typography>
        <Typography
          variant="caption"
          sx={{
            fontSize: "0.68rem",
            color: COLORS.text_muted,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            fontWeight: 600,
            display: "block",
            mt: 0.2,
          }}
        >
          Enterprise Portal
        </Typography>
      </Box>
    </Box>
  );
};

export default SidebarHeader;
