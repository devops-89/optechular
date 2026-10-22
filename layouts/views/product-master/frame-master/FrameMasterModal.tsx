"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Switch,
  Box,
  Typography,
  IconButton,
} from "@mui/material";
import { CloseRounded } from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import { FrameMasterItem, ModalMode } from "./types";
import { BRANDS, CATEGORIES, RIM_TYPES } from "./initialData";

interface FrameMasterModalProps {
  mode: ModalMode;
  item: FrameMasterItem | null;
  onClose: () => void;
  onSave: (savedItem: Partial<FrameMasterItem>) => void;
}

const FrameMasterModal = ({
  mode,
  item,
  onClose,
  onSave,
}: FrameMasterModalProps) => {
  const [brandName, setBrandName] = useState("");
  const [modelNo, setModelNo] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [rimType, setRimType] = useState(RIM_TYPES[0]);
  const [status, setStatus] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const availableBrands = BRANDS.filter((b) => b !== "All Brands");

  useEffect(() => {
    if (item && (mode === "edit" || mode === "view")) {
      setBrandName(item.brandName);
      setModelNo(item.modelNo);
      setCategory(item.category);
      setRimType(item.rimType);
      setStatus(item.status);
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

    onSave({
      id: item?.id,
      brandName,
      modelNo,
      category,
      rimType,
      status,
    });
  };

  if (!mode) return null;

  const isView = mode === "view";
  const title =
    mode === "add"
      ? "Add Frame Master"
      : mode === "edit"
      ? "Edit Frame Master"
      : "Frame Master Details";

  return (
    <Dialog
      open={Boolean(mode)}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: "14px",
            p: 1,
            backgroundColor: COLORS.white,
            boxShadow: "0 20px 40px rgba(0, 0, 0, 0.12)",
          },
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          pb: 1,
          pt: 1.5,
          px: 2,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700, color: COLORS.text_primary, fontSize: "1.15rem" }}>
          {title}
        </Typography>
        <IconButton size="small" onClick={onClose} sx={{ color: COLORS.icon_clear }}>
          <CloseRounded sx={{ fontSize: 20 }} />
        </IconButton>
      </DialogTitle>

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <DialogContent sx={{ px: 2, py: 1.5 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.2 }}>
            {/* Brand Name */}
            <FormControl fullWidth size="small">
              <InputLabel id="brand-select-label" sx={{ color: COLORS.text_muted }}>
                Brand Name
              </InputLabel>
              <Select
                labelId="brand-select-label"
                label="Brand Name"
                disabled={isView}
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                error={Boolean(errors.brandName)}
                sx={{
                  borderRadius: "8px",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: errors.brandName ? "#ef4444" : COLORS.search_border,
                  },
                }}
              >
                {availableBrands.map((b) => (
                  <MenuItem key={b} value={b}>
                    {b}
                  </MenuItem>
                ))}
              </Select>
              {errors.brandName && (
                <Typography sx={{ color: "#ef4444", fontSize: "0.72rem", mt: 0.5, ml: 1 }}>
                  {errors.brandName}
                </Typography>
              )}
            </FormControl>

            {/* Model No */}
            <TextField
              fullWidth
              size="small"
              label="Model No"
              disabled={isView}
              value={modelNo}
              onChange={(e) => setModelNo(e.target.value)}
              error={Boolean(errors.modelNo)}
              helperText={errors.modelNo}
              placeholder="e.g. Vera, Ceres, ASCENT"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  "& fieldset": {
                    borderColor: errors.modelNo ? "#ef4444" : COLORS.search_border,
                  },
                },
              }}
            />

            {/* Category */}
            <FormControl fullWidth size="small">
              <InputLabel id="category-select-label" sx={{ color: COLORS.text_muted }}>
                Category
              </InputLabel>
              <Select
                labelId="category-select-label"
                label="Category"
                disabled={isView}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                sx={{
                  borderRadius: "8px",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: COLORS.search_border,
                  },
                }}
              >
                {CATEGORIES.map((c) => (
                  <MenuItem key={c} value={c}>
                    {c}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Rim Type */}
            <FormControl fullWidth size="small">
              <InputLabel id="rim-type-select-label" sx={{ color: COLORS.text_muted }}>
                Rim Type
              </InputLabel>
              <Select
                labelId="rim-type-select-label"
                label="Rim Type"
                disabled={isView}
                value={rimType}
                onChange={(e) => setRimType(e.target.value)}
                sx={{
                  borderRadius: "8px",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: COLORS.search_border,
                  },
                }}
              >
                {RIM_TYPES.map((r) => (
                  <MenuItem key={r} value={r}>
                    {r}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Status Switch */}
            <FormControlLabel
              control={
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
              }
              label={
                <Typography sx={{ fontSize: "0.875rem", color: COLORS.text_primary }}>
                  {status ? "Active" : "Inactive"}
                </Typography>
              }
            />
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 2, pb: 2, pt: 1, gap: 1 }}>
          <Button
            onClick={onClose}
            sx={{
              textTransform: "none",
              color: COLORS.text_secondary,
              fontWeight: 500,
              borderRadius: "8px",
            }}
          >
            {isView ? "Close" : "Cancel"}
          </Button>
          {!isView && (
            <Button
              type="submit"
              variant="contained"
              sx={{
                textTransform: "none",
                backgroundColor: COLORS.primary,
                color: COLORS.white,
                fontWeight: 600,
                borderRadius: "8px",
                px: 2.5,
                "&:hover": {
                  backgroundColor: "#0369a1",
                },
              }}
            >
              {mode === "add" ? "Add Frame" : "Save Changes"}
            </Button>
          )}
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default FrameMasterModal;
