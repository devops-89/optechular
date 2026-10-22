"use client";

import React from "react";
import {
  Box,
  Typography,
  FormControl,
  Select,
  MenuItem,
  Button,
} from "@mui/material";
import { FilterListRounded, KeyboardArrowDownRounded, RestartAltRounded } from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import {
  BRAND_GROUPS,
  BRAND_CATEGORIES,
  CATEGORIES_FILTER,
  STATUS_OPTIONS,
} from "./initialData";

interface BrandFilterProps {
  selectedGroup: string;
  onGroupChange: (group: string) => void;
  selectedBrandCategory: string;
  onBrandCategoryChange: (cat: string) => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  onClearFilters: () => void;
}

const BrandFilter = ({
  selectedGroup,
  onGroupChange,
  selectedBrandCategory,
  onBrandCategoryChange,
  selectedCategory,
  onCategoryChange,
  selectedStatus,
  onStatusChange,
  onClearFilters,
}: BrandFilterProps) => {
  const isFiltered =
    selectedGroup !== "All Brand Groups" ||
    selectedBrandCategory !== "All Brand Categories" ||
    selectedCategory !== "All Categories" ||
    selectedStatus !== "All Status";

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 1.5,
        mb: 2.5,
      }}
    >
      {/* Filter Label with Icon */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, mr: 0.5 }}>
        <FilterListRounded sx={{ fontSize: 18, color: COLORS.icon_muted }} />
        <Typography
          sx={{
            fontSize: "0.85rem",
            fontWeight: 600,
            color: COLORS.text_secondary,
          }}
        >
          Filters:
        </Typography>
      </Box>

      {/* Dropdown 1: Brand Group */}
      <FormControl size="small" sx={{ minWidth: { xs: "100%", sm: 160 } }}>
        <Select
          value={selectedGroup}
          onChange={(e) => onGroupChange(e.target.value)}
          IconComponent={KeyboardArrowDownRounded}
          sx={{
            borderRadius: "8px",
            backgroundColor: COLORS.white,
            fontSize: "0.835rem",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: COLORS.search_border,
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: COLORS.border_hover,
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: COLORS.primary,
            },
          }}
        >
          {BRAND_GROUPS.map((group) => (
            <MenuItem key={group} value={group} sx={{ fontSize: "0.835rem" }}>
              {group}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Dropdown 2: Brand Category */}
      <FormControl size="small" sx={{ minWidth: { xs: "100%", sm: 175 } }}>
        <Select
          value={selectedBrandCategory}
          onChange={(e) => onBrandCategoryChange(e.target.value)}
          IconComponent={KeyboardArrowDownRounded}
          sx={{
            borderRadius: "8px",
            backgroundColor: COLORS.white,
            fontSize: "0.835rem",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: COLORS.search_border,
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: COLORS.border_hover,
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: COLORS.primary,
            },
          }}
        >
          {BRAND_CATEGORIES.map((cat) => (
            <MenuItem key={cat} value={cat} sx={{ fontSize: "0.835rem" }}>
              {cat}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Dropdown 3: Category */}
      <FormControl size="small" sx={{ minWidth: { xs: "100%", sm: 160 } }}>
        <Select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          IconComponent={KeyboardArrowDownRounded}
          sx={{
            borderRadius: "8px",
            backgroundColor: COLORS.white,
            fontSize: "0.835rem",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: COLORS.search_border,
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: COLORS.border_hover,
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: COLORS.primary,
            },
          }}
        >
          {CATEGORIES_FILTER.map((c) => (
            <MenuItem key={c} value={c} sx={{ fontSize: "0.835rem" }}>
              {c}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Dropdown 4: Status */}
      <FormControl size="small" sx={{ minWidth: { xs: "100%", sm: 130 } }}>
        <Select
          value={selectedStatus}
          onChange={(e) => onStatusChange(e.target.value)}
          IconComponent={KeyboardArrowDownRounded}
          sx={{
            borderRadius: "8px",
            backgroundColor: COLORS.white,
            fontSize: "0.835rem",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: COLORS.search_border,
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: COLORS.border_hover,
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: COLORS.primary,
            },
          }}
        >
          {STATUS_OPTIONS.map((s) => (
            <MenuItem key={s} value={s} sx={{ fontSize: "0.835rem" }}>
              {s}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Clear Filters Button */}
      {isFiltered && (
        <Button
          size="small"
          startIcon={<RestartAltRounded sx={{ fontSize: 16 }} />}
          onClick={onClearFilters}
          sx={{
            textTransform: "none",
            color: COLORS.text_muted,
            fontSize: "0.8rem",
            fontWeight: 500,
            borderRadius: "8px",
            px: 1.5,
            py: 0.6,
            "&:hover": {
              color: COLORS.primary,
              backgroundColor: COLORS.hover_bg,
            },
          }}
        >
          Clear
        </Button>
      )}
    </Box>
  );
};

export default BrandFilter;
