"use client";

import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
} from "@mui/material";
import {
  ArrowBackRounded,
  CheckRounded,
  AddRounded,
} from "@mui/icons-material";
import { useModal } from "@/store/useModal";
import { COLORS } from "@/utils/enum";
import { BrandCategoryItem, BrandCategoryModalMode } from "@/layouts/views/other-masters/brand-category/types";

interface BrandCategoryModalProps {
  mode: BrandCategoryModalMode;
  item?: BrandCategoryItem | null;
  onSave?: (savedItem: Partial<BrandCategoryItem>) => void;
}

export default function BrandCategoryModal({
  mode,
  item,
  onSave,
}: BrandCategoryModalProps) {
  const { hideModal } = useModal();
  const [brandCategory, setBrandCategory] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (item && (mode === "edit" || mode === "view")) {
      setBrandCategory(item.brandCategory || "");
    } else {
      setBrandCategory("");
    }
    setError("");
  }, [item, mode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!brandCategory.trim()) {
      setError("Please enter a Brand Category name.");
      return;
    }

    if (onSave) {
      onSave({
        id: item?.id,
        brandCategory: brandCategory.trim(),
        status: item?.status ?? true,
      });
    }
    hideModal();
  };

  const isView = mode === "view";
  const isEdit = mode === "edit";

  const title =
    mode === "add"
      ? "Create Brand Category"
      : isEdit
      ? "Edit Brand Category"
      : "Brand Category Details";

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate sx={{ width: "100%" }}>
      {/* Header with Back Arrow matching Screenshot 1: ← Create Brand Category */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
        <IconButton
          onClick={() => hideModal()}
          size="small"
          aria-label="Back"
          sx={{
            color: COLORS.text_primary,
            p: 0.5,
            borderRadius: "8px",
            "&:hover": {
              backgroundColor: COLORS.hover_bg,
            },
          }}
        >
          <ArrowBackRounded sx={{ fontSize: 22 }} />
        </IconButton>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: COLORS.text_primary,
            fontSize: "1.25rem",
            lineHeight: 1.25,
          }}
        >
          {title}
        </Typography>
      </Box>

      {/* Input Field matching Screenshot 1 */}
      <Box sx={{ mb: 3 }}>
        <Typography
          sx={{
            fontSize: "0.825rem",
            fontWeight: 600,
            color: COLORS.text_secondary,
            mb: 0.8,
          }}
        >
          Brand Category
        </Typography>
        <TextField
          fullWidth
          size="small"
          disabled={isView}
          autoFocus
          value={brandCategory}
          onChange={(e) => {
            setBrandCategory(e.target.value);
            if (error) setError("");
          }}
          error={Boolean(error)}
          placeholder="e.g. Summer Tournament 2023"
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "8px",
              backgroundColor: COLORS.white,
              fontSize: "0.9rem",
              "& fieldset": { borderColor: error ? COLORS.error : COLORS.search_border },
              "&:hover fieldset": { borderColor: error ? COLORS.error : COLORS.border_hover },
              "&.Mui-focused fieldset": { borderColor: error ? COLORS.error : COLORS.primary },
            },
            "& .MuiInputBase-input::placeholder": {
              color: COLORS.text_placeholder,
              opacity: 1,
            },
          }}
        />
        {error && (
          <Typography sx={{ color: COLORS.error, fontSize: "0.75rem", mt: 0.5 }}>
            {error}
          </Typography>
        )}
      </Box>

      {/* Actions Footer */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: 1.5,
          pt: 3,
        }}
      >
        <Button
          type="button"
          onClick={() => hideModal()}
          variant="outlined"
          sx={{
            textTransform: "none",
            color: COLORS.text_secondary,
            borderColor: COLORS.sidebar_border,
            backgroundColor: COLORS.white,
            fontWeight: 600,
            fontSize: "0.85rem",
            borderRadius: "8px",
            px: 2.5,
            py: 0.8,
            "&:hover": {
              borderColor: COLORS.border_hover,
              backgroundColor: COLORS.hover_bg,
            },
          }}
        >
          {isView ? "Close" : "Cancel"}
        </Button>

        {!isView && (
          <Button
            type="submit"
            variant="contained"
            startIcon={isEdit ? <CheckRounded sx={{ fontSize: 18 }} /> : <AddRounded sx={{ fontSize: 18 }} />}
            sx={{
              backgroundColor: COLORS.primary,
              color: COLORS.white,
              textTransform: "none",
              fontWeight: 600,
              fontSize: "0.875rem",
              borderRadius: "8px",
              px: 3,
              py: 0.85,
              boxShadow: `0 2px 8px ${COLORS.primary_glow}`,
              "&:hover": {
                backgroundColor: COLORS.primary_hover,
                boxShadow: `0 4px 12px ${COLORS.primary_glow}`,
              },
            }}
          >
            {isEdit ? "Update Brand Category" : "Create Brand Category"}
          </Button>
        )}
      </Box>
    </Box>
  );
}
