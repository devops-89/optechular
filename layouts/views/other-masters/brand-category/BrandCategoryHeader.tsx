"use client";

import React from "react";
import { Box, Typography, Button, TextField, InputAdornment } from "@mui/material";
import { AddRounded, SearchRounded } from "@mui/icons-material";
import { COLORS } from "@/utils/enum";

interface BrandCategoryHeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onAddClick: () => void;
}

const BrandCategoryHeader = ({
  searchQuery,
  onSearchChange,
  onAddClick,
}: BrandCategoryHeaderProps) => {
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
      {/* Title */}
      <Typography
        variant="h5"
        sx={{
          fontWeight: 700,
          color: COLORS.text_primary,
          fontSize: "1.45rem",
          letterSpacing: "-0.01em",
        }}
      >
        Brand Category
      </Typography>

      {/* Right Actions: Search & + Add Category Button */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap" }}>
        <TextField
          size="small"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search..."
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRounded sx={{ fontSize: 18, color: COLORS.icon_muted }} />
                </InputAdornment>
              ),
            },
          }}
          sx={{
            width: { xs: "100%", sm: 220, md: 240 },
            "& .MuiOutlinedInput-root": {
              borderRadius: "8px",
              backgroundColor: COLORS.white,
              fontSize: "0.85rem",
              "& fieldset": {
                borderColor: COLORS.search_border,
              },
              "&:hover fieldset": {
                borderColor: COLORS.border_hover,
              },
              "&.Mui-focused fieldset": {
                borderColor: COLORS.primary,
              },
            },
          }}
        />

        <Button
          variant="contained"
          startIcon={<AddRounded sx={{ fontSize: 18 }} />}
          onClick={onAddClick}
          sx={{
            backgroundColor: COLORS.primary,
            color: COLORS.white,
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.875rem",
            borderRadius: "8px",
            px: 2.2,
            py: 0.9,
            boxShadow: `0 2px 8px ${COLORS.primary_glow}`,
            "&:hover": {
              backgroundColor: COLORS.primary_hover,
              boxShadow: `0 4px 12px ${COLORS.primary_glow}`,
            },
          }}
        >
          Add Category
        </Button>
      </Box>
    </Box>
  );
};

export default BrandCategoryHeader;
