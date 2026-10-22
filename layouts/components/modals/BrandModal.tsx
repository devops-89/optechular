"use client";

import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  FormControl,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Button,
} from "@mui/material";
import {
  BrandingWatermarkRounded,
  KeyboardArrowDownRounded,
  CheckRounded,
  AddRounded,
  VisibilityRounded,
} from "@mui/icons-material";
import { useModal } from "@/store/useModal";
import { COLORS } from "@/utils/enum";
import { BrandItem, BrandModalMode } from "@/layouts/views/product-master/brand/types";
import {
  BRAND_GROUPS,
  BRAND_CATEGORIES,
} from "@/layouts/views/product-master/brand/initialData";

interface BrandModalProps {
  mode: BrandModalMode;
  item?: BrandItem | null;
  onSave?: (savedItem: Partial<BrandItem>) => void;
}

export default function BrandModal({ mode, item, onSave }: BrandModalProps) {
  const { hideModal } = useModal();
  const [brandName, setBrandName] = useState("");
  const [contactLens, setContactLens] = useState(false);
  const [opticalLens, setOpticalLens] = useState(false);
  const [frame, setFrame] = useState(false);
  const [accessories, setAccessories] = useState(false);
  const [brandGroup, setBrandGroup] = useState("");
  const [brandCategory, setBrandCategory] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const availableGroups = BRAND_GROUPS.filter((g) => g !== "All Brand Groups");
  const availableCategories = BRAND_CATEGORIES.filter((c) => c !== "All Brand Categories");

  useEffect(() => {
    if (item && (mode === "edit" || mode === "view")) {
      setBrandName(item.brandName || "");
      setBrandGroup(item.brandGroup || "");
      setBrandCategory(item.brandCategoryName || "");

      const active = item.activeFor || "";
      setContactLens(active.includes("CL"));
      setOpticalLens(active.includes("OL"));
      setFrame(active.includes("F"));
      setAccessories(active.includes("A"));
    } else {
      setBrandName("");
      setBrandGroup("");
      setBrandCategory("");
      setContactLens(false);
      setOpticalLens(false);
      setFrame(false);
      setAccessories(false);
    }
    setErrors({});
  }, [item, mode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!brandName.trim()) {
      newErrors.brandName = "Brand Name is required";
    }
    if (!brandGroup) {
      newErrors.brandGroup = "Brand Group is required";
    }
    if (!brandCategory) {
      newErrors.brandCategory = "Brand Category is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Compute activeFor string
    const activeParts: string[] = [];
    if (frame) activeParts.push("F");
    if (contactLens) activeParts.push("CL");
    if (opticalLens) activeParts.push("OL");
    if (accessories) activeParts.push("A");
    const activeForStr = activeParts.length > 0 ? activeParts.join("/") : "F/S";

    if (onSave) {
      onSave({
        id: item?.id,
        brandName: brandName.trim(),
        brandGroup,
        brandCategoryName: brandCategory,
        activeFor: activeForStr,
        status: item?.status ?? true,
      });
    }
    hideModal();
  };

  const isView = mode === "view";
  const isEdit = mode === "edit";

  const title =
    mode === "add" ? "Create New Brand" : isEdit ? "Edit Brand" : "Brand Details";

  const subtitle =
    mode === "add"
      ? "Create a new optical brand entry with group and category classifications."
      : isEdit
      ? "Update brand information, category classification, and operational status."
      : "Detailed specifications of the selected brand.";

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate sx={{ width: "100%" }}>
      {/* Header with Icon Badge */}
      <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2, mb: 3 }}>
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: "12px",
            backgroundColor: COLORS.primary_light,
            color: COLORS.primary,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {isView ? (
            <VisibilityRounded sx={{ fontSize: 22 }} />
          ) : (
            <BrandingWatermarkRounded sx={{ fontSize: 22 }} />
          )}
        </Box>
        <Box sx={{ pr: 4 }}>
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
          <Typography
            variant="body2"
            sx={{
              color: COLORS.text_muted,
              fontSize: "0.825rem",
              mt: 0.4,
            }}
          >
            {subtitle}
          </Typography>
        </Box>
      </Box>

      {/* Form Fields matching Create New Brand screenshot */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
        {/* Brand Name Input */}
        <Box>
          <Typography sx={{ fontSize: "0.825rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.8 }}>
            Brand Name
          </Typography>
          <TextField
            fullWidth
            size="small"
            disabled={isView}
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            error={Boolean(errors.brandName)}
            placeholder=""
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                backgroundColor: COLORS.white,
                fontSize: "0.9rem",
                "& fieldset": { borderColor: errors.brandName ? COLORS.error : COLORS.search_border },
                "&:hover fieldset": { borderColor: errors.brandName ? COLORS.error : COLORS.border_hover },
                "&.Mui-focused fieldset": { borderColor: errors.brandName ? COLORS.error : COLORS.primary },
              },
            }}
          />
          {errors.brandName && (
            <Typography sx={{ color: COLORS.error, fontSize: "0.725rem", mt: 0.4 }}>
              {errors.brandName}
            </Typography>
          )}
        </Box>

        {/* Checkboxes Row */}
        <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: { xs: 1.5, sm: 3 } }}>
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                disabled={isView}
                checked={contactLens}
                onChange={(e) => setContactLens(e.target.checked)}
                sx={{ color: COLORS.search_border, "&.Mui-checked": { color: COLORS.primary } }}
              />
            }
            label={<Typography sx={{ fontSize: "0.875rem", color: COLORS.text_secondary }}>Contact Lens</Typography>}
          />

          <FormControlLabel
            control={
              <Checkbox
                size="small"
                disabled={isView}
                checked={opticalLens}
                onChange={(e) => setOpticalLens(e.target.checked)}
                sx={{ color: COLORS.search_border, "&.Mui-checked": { color: COLORS.primary } }}
              />
            }
            label={<Typography sx={{ fontSize: "0.875rem", color: COLORS.text_secondary }}>Optical Lens</Typography>}
          />

          <FormControlLabel
            control={
              <Checkbox
                size="small"
                disabled={isView}
                checked={frame}
                onChange={(e) => setFrame(e.target.checked)}
                sx={{ color: COLORS.search_border, "&.Mui-checked": { color: COLORS.primary } }}
              />
            }
            label={<Typography sx={{ fontSize: "0.875rem", color: COLORS.text_secondary }}>Frame</Typography>}
          />

          <FormControlLabel
            control={
              <Checkbox
                size="small"
                disabled={isView}
                checked={accessories}
                onChange={(e) => setAccessories(e.target.checked)}
                sx={{ color: COLORS.search_border, "&.Mui-checked": { color: COLORS.primary } }}
              />
            }
            label={<Typography sx={{ fontSize: "0.875rem", color: COLORS.text_secondary }}>Accessories</Typography>}
          />
        </Box>

        {/* Brand Group Dropdown */}
        <Box>
          <Typography sx={{ fontSize: "0.825rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.8 }}>
            Brand Group
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              disabled={isView}
              value={brandGroup}
              onChange={(e) => setBrandGroup(e.target.value)}
              displayEmpty
              IconComponent={KeyboardArrowDownRounded}
              error={Boolean(errors.brandGroup)}
              sx={{
                borderRadius: "8px",
                backgroundColor: COLORS.white,
                fontSize: "0.875rem",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: errors.brandGroup ? COLORS.error : COLORS.search_border,
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: errors.brandGroup ? COLORS.error : COLORS.border_hover,
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: errors.brandGroup ? COLORS.error : COLORS.primary,
                },
              }}
            >
              <MenuItem value="" disabled sx={{ color: COLORS.text_placeholder, fontSize: "0.875rem" }}>
                Select Brand Group
              </MenuItem>
              {availableGroups.map((group) => (
                <MenuItem key={group} value={group} sx={{ fontSize: "0.875rem" }}>
                  {group}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Brand Category Dropdown */}
        <Box>
          <Typography sx={{ fontSize: "0.825rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.8 }}>
            Brand Category
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              disabled={isView}
              value={brandCategory}
              onChange={(e) => setBrandCategory(e.target.value)}
              displayEmpty
              IconComponent={KeyboardArrowDownRounded}
              error={Boolean(errors.brandCategory)}
              sx={{
                borderRadius: "8px",
                backgroundColor: COLORS.white,
                fontSize: "0.875rem",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: errors.brandCategory ? COLORS.error : COLORS.search_border,
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: errors.brandCategory ? COLORS.error : COLORS.border_hover,
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: errors.brandCategory ? COLORS.error : COLORS.primary,
                },
              }}
            >
              <MenuItem value="" disabled sx={{ color: COLORS.text_placeholder, fontSize: "0.875rem" }}>
                Select Brand
              </MenuItem>
              {availableCategories.map((cat) => (
                <MenuItem key={cat} value={cat} sx={{ fontSize: "0.875rem" }}>
                  {cat}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>

      {/* Modal Actions Footer */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: 1.5,
          mt: 3.5,
          pt: 2.5,
          borderTop: `1px solid ${COLORS.sidebar_divider}`,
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
              textTransform: "none",
              backgroundColor: COLORS.primary,
              color: COLORS.white,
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
            {isEdit ? "Update Brand" : "Create Brand"}
          </Button>
        )}
      </Box>
    </Box>
  );
}
