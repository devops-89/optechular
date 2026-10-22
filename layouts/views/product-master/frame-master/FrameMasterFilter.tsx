"use client";

import React from "react";
import {
  Box,
  FormControl,
  Select,
  MenuItem,
  TextField,
  Button,
} from "@mui/material";
import { KeyboardArrowDownRounded } from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import { BRANDS } from "./initialData";

interface FrameMasterFilterProps {
  selectedBrand: string;
  onBrandChange: (brand: string) => void;
  searchModelNo: string;
  onSearchChange: (search: string) => void;
  onClearFilters: () => void;
}

const FrameMasterFilter = ({
  selectedBrand,
  onBrandChange,
  searchModelNo,
  onSearchChange,
  onClearFilters,
}: FrameMasterFilterProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 2,
        mb: 2.5,
      }}
    >
      {/* Filter by Brand Dropdown */}
      <FormControl size="small" sx={{ minWidth: 200 }}>
        <Select
          displayEmpty
          value={selectedBrand}
          onChange={(e) => onBrandChange(e.target.value)}
          IconComponent={KeyboardArrowDownRounded}
          renderValue={(selected) => {
            if (!selected || selected === "All Brands") {
              return (
                <Box sx={{ color: COLORS.text_muted, fontSize: "0.875rem" }}>
                  Filter by Brand
                </Box>
              );
            }
            return (
              <Box sx={{ color: COLORS.text_primary, fontSize: "0.875rem" }}>
                {selected}
              </Box>
            );
          }}
          sx={{
            borderRadius: "8px",
            backgroundColor: COLORS.white,
            fontSize: "0.875rem",
            color: COLORS.text_primary,
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: COLORS.search_border,
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#cbd5e1",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: COLORS.primary,
              borderWidth: "1.5px",
            },
            "& .MuiSelect-icon": {
              color: COLORS.icon_arrow,
            },
          }}
        >
          {BRANDS.map((brand) => (
            <MenuItem key={brand} value={brand} sx={{ fontSize: "0.875rem" }}>
              {brand}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Search Model No Input */}
      <TextField
        size="small"
        label="Search Model No"
        value={searchModelNo}
        onChange={(e) => onSearchChange(e.target.value)}
        sx={{
          minWidth: 220,
          "& .MuiOutlinedInput-root": {
            borderRadius: "8px",
            backgroundColor: COLORS.white,
            fontSize: "0.875rem",
            color: COLORS.text_primary,
            "& fieldset": {
              borderColor: COLORS.search_border,
            },
            "&:hover fieldset": {
              borderColor: "#cbd5e1",
            },
            "&.Mui-focused fieldset": {
              borderColor: COLORS.primary,
              borderWidth: "1.5px",
            },
          },
          "& .MuiInputLabel-root": {
            fontSize: "0.85rem",
            color: COLORS.text_muted,
            "&.Mui-focused": {
              color: COLORS.primary,
            },
          },
        }}
      />

      {/* Clear Filters Button */}
      <Button
        variant="text"
        onClick={onClearFilters}
        sx={{
          textTransform: "none",
          color: COLORS.text_secondary,
          fontWeight: 600,
          fontSize: "0.85rem",
          px: 1.5,
          py: 0.7,
          borderRadius: "8px",
          "&:hover": {
            backgroundColor: COLORS.hover_bg,
            color: COLORS.text_primary,
          },
        }}
      >
        Clear Filters
      </Button>
    </Box>
  );
};

export default FrameMasterFilter;
