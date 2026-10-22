"use client";

import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { AddRounded } from "@mui/icons-material";
import { COLORS } from "@/utils/enum";

interface FrameMasterHeaderProps {
  onAddClick: () => void;
}

const FrameMasterHeader = ({ onAddClick }: FrameMasterHeaderProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 2,
        mb: 2.5,
      }}
    >
      <Typography
        variant="h5"
        sx={{
          fontWeight: 700,
          color: COLORS.text_primary,
          fontSize: "1.45rem",
          letterSpacing: "-0.01em",
        }}
      >
        Frame Master
      </Typography>

      <Button
        variant="contained"
        startIcon={<AddRounded sx={{ fontSize: 20 }} />}
        onClick={onAddClick}
        sx={{
          backgroundColor: COLORS.primary,
          color: COLORS.white,
          textTransform: "none",
          fontWeight: 600,
          fontSize: "0.875rem",
          borderRadius: "8px",
          px: 2,
          py: 1,
          boxShadow: `0 2px 8px ${COLORS.primary_glow}`,
          "&:hover": {
            backgroundColor: COLORS.primary_hover,
            boxShadow: `0 4px 12px ${COLORS.primary_glow}`,
          },
        }}
      >
        Add Frame Master
      </Button>
    </Box>
  );
};

export default FrameMasterHeader;
