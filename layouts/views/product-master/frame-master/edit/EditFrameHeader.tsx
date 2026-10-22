"use client";

import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { ArrowBackRounded } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { COLORS } from "@/utils/enum";

interface EditFrameHeaderProps {
  onBack?: () => void;
}

const EditFrameHeader = ({ onBack }: EditFrameHeaderProps) => {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.push("/dashboard/product-master/frame-master");
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 2,
        mb: 3,
      }}
    >
      <Typography
        variant="h5"
        sx={{
          fontWeight: 700,
          color: COLORS.text_primary,
          fontSize: "1.35rem",
          letterSpacing: "-0.01em",
        }}
      >
        Edit Frame
      </Typography>

      <Button
        variant="contained"
        startIcon={<ArrowBackRounded sx={{ fontSize: 18 }} />}
        onClick={handleBack}
        sx={{
          backgroundColor: COLORS.primary,
          color: COLORS.white,
          textTransform: "none",
          fontWeight: 600,
          fontSize: "0.85rem",
          borderRadius: "8px",
          px: 2.2,
          py: 0.8,
          boxShadow: `0 2px 8px ${COLORS.primary_glow}`,
          "&:hover": {
            backgroundColor: COLORS.primary_hover,
            boxShadow: `0 4px 12px ${COLORS.primary_glow}`,
          },
        }}
      >
        Back
      </Button>
    </Box>
  );
};

export default EditFrameHeader;
