"use client";

import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  FormControl,
  Select,
  MenuItem,
  Switch,
  Button,
} from "@mui/material";
import {
  KeyboardArrowDownRounded,
  CheckRounded,
  AddRounded,
  VisibilityRounded,
  FilterFramesRounded,
} from "@mui/icons-material";
import { useModal } from "@/store/useModal";
import { COLORS } from "@/utils/enum";
import { FrameMasterItem, ModalMode } from "@/layouts/views/product-master/frame-master/types";
import { BRANDS, CATEGORIES, RIM_TYPES } from "@/layouts/views/product-master/frame-master/initialData";

interface FrameMasterModalProps {
  mode: ModalMode;
  item?: FrameMasterItem | null;
  onSave?: (savedItem: Partial<FrameMasterItem>) => void;
}

export default function FrameMasterModal({
  mode,
  item,
  onSave,
}: FrameMasterModalProps) {
  const { hideModal } = useModal();
  const [brandName, setBrandName] = useState("");
  const [modelNo, setModelNo] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [rimType, setRimType] = useState(RIM_TYPES[0]);
  const [status, setStatus] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const availableBrands = BRANDS.filter((b) => b !== "All Brands");

  useEffect(() => {
    if (item && (mode === "edit" || mode === "view")) {
      setBrandName(item.brandName || "");
      setModelNo(item.modelNo || "");
      setCategory(item.category || CATEGORIES[0]);
      setRimType(item.rimType || RIM_TYPES[0]);
      setStatus(item.status ?? true);
    } else {
      setBrandName(availableBrands[0] || "");
      setModelNo("");
      setCategory(CATEGORIES[0]);
      setRimType(RIM_TYPES[0]);
      setStatus(true);
    }
    setErrors({});
  }, [item, mode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!brandName.trim()) {
      newErrors.brandName = "Brand Name is required";
    }
    if (!modelNo.trim()) {
      newErrors.modelNo = "Model No is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (onSave) {
      onSave({
        id: item?.id,
        brandName,
        modelNo,
        category,
        rimType,
        status,
      });
    }
    hideModal();
  };

  const isView = mode === "view";
  const isEdit = mode === "edit";

  const title =
    mode === "add"
      ? "Add Frame Master"
      : isEdit
      ? "Edit Frame Master"
      : "Frame Master Details";

  const subtitle =
    mode === "add"
      ? "Create a new frame master entry with brand, model, and category specifications."
      : isEdit
      ? "Update details, category, and status for this frame master."
      : "Detailed specifications of the selected frame master.";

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
            <FilterFramesRounded sx={{ fontSize: 22 }} />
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

      {/* Form Fields */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
        {/* Row 1: Brand & Model No */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 2,
          }}
        >
          {/* Brand Name */}
          <Box>
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
              Brand Name <Box component="span" sx={{ color: COLORS.error }}>*</Box>
            </Typography>
            <FormControl fullWidth size="small">
              <Select
                disabled={isView}
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                IconComponent={KeyboardArrowDownRounded}
                error={Boolean(errors.brandName)}
                sx={{
                  borderRadius: "8px",
                  backgroundColor: COLORS.white,
                  fontSize: "0.85rem",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: errors.brandName ? COLORS.error : COLORS.search_border,
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: errors.brandName ? COLORS.error : COLORS.border_hover,
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: errors.brandName ? COLORS.error : COLORS.primary,
                  },
                }}
              >
                {availableBrands.map((b) => (
                  <MenuItem key={b} value={b} sx={{ fontSize: "0.85rem" }}>
                    {b}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            {errors.brandName && (
              <Typography sx={{ color: COLORS.error, fontSize: "0.725rem", mt: 0.4 }}>
                {errors.brandName}
              </Typography>
            )}
          </Box>

          {/* Model No */}
          <Box>
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
              Model No <Box component="span" sx={{ color: COLORS.error }}>*</Box>
            </Typography>
            <TextField
              fullWidth
              size="small"
              disabled={isView}
              value={modelNo}
              onChange={(e) => setModelNo(e.target.value)}
              error={Boolean(errors.modelNo)}
              placeholder="e.g. Vera, 0AN7258U"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  backgroundColor: COLORS.white,
                  fontSize: "0.85rem",
                  "& fieldset": {
                    borderColor: errors.modelNo ? COLORS.error : COLORS.search_border,
                  },
                  "&:hover fieldset": {
                    borderColor: errors.modelNo ? COLORS.error : COLORS.border_hover,
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: errors.modelNo ? COLORS.error : COLORS.primary,
                  },
                },
              }}
            />
            {errors.modelNo && (
              <Typography sx={{ color: COLORS.error, fontSize: "0.725rem", mt: 0.4 }}>
                {errors.modelNo}
              </Typography>
            )}
          </Box>
        </Box>

        {/* Row 2: Category & Rim Type */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 2,
          }}
        >
          {/* Category */}
          <Box>
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
              Category
            </Typography>
            <FormControl fullWidth size="small">
              <Select
                disabled={isView}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                IconComponent={KeyboardArrowDownRounded}
                sx={{
                  borderRadius: "8px",
                  backgroundColor: COLORS.white,
                  fontSize: "0.85rem",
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
                {CATEGORIES.map((c) => (
                  <MenuItem key={c} value={c} sx={{ fontSize: "0.85rem" }}>
                    {c}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          {/* Rim Type */}
          <Box>
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
              Rim Type
            </Typography>
            <FormControl fullWidth size="small">
              <Select
                disabled={isView}
                value={rimType}
                onChange={(e) => setRimType(e.target.value)}
                IconComponent={KeyboardArrowDownRounded}
                sx={{
                  borderRadius: "8px",
                  backgroundColor: COLORS.white,
                  fontSize: "0.85rem",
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
                {RIM_TYPES.map((r) => (
                  <MenuItem key={r} value={r} sx={{ fontSize: "0.85rem" }}>
                    {r}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </Box>

        {/* Active Status Card */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            p: 1.8,
            px: 2.2,
            borderRadius: "10px",
            backgroundColor: COLORS.search_bg,
            border: `1px solid ${COLORS.sidebar_border}`,
          }}
        >
          <Box sx={{ pr: 2 }}>
            <Typography sx={{ fontSize: "0.85rem", fontWeight: 600, color: COLORS.text_primary }}>
              Active Status
            </Typography>
            <Typography sx={{ fontSize: "0.75rem", color: COLORS.text_muted, mt: 0.2 }}>
              {status ? "This frame master is active and available in catalog." : "This frame master is currently deactivated."}
            </Typography>
          </Box>

          <Switch
            checked={status}
            disabled={isView}
            onChange={(e) => setStatus(e.target.checked)}
            sx={{
              "& .MuiSwitch-switchBase.Mui-checked": {
                color: COLORS.primary,
              },
              "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                backgroundColor: COLORS.primary,
              },
            }}
          />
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
            {isEdit ? "Update Frame" : "Add Frame"}
          </Button>
        )}
      </Box>
    </Box>
  );
}
