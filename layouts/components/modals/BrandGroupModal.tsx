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
  VisibilityRounded,
} from "@mui/icons-material";
import { useModal } from "@/store/useModal";
import { COLORS } from "@/utils/enum";
import { BrandGroupItem, BrandGroupModalMode } from "@/layouts/views/other-masters/brand-group/types";

interface BrandGroupModalProps {
  mode: BrandGroupModalMode;
  item?: BrandGroupItem | null;
  onSave?: (savedItem: Partial<BrandGroupItem>) => void;
}

export default function BrandGroupModal({
  mode,
  item,
  onSave,
}: BrandGroupModalProps) {
  const { hideModal } = useModal();
  const [brandGroup, setBrandGroup] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (item && (mode === "edit" || mode === "view")) {
      setBrandGroup(item.brandGroup || "");
    } else {
      setBrandGroup("");
    }
    setError("");
  }, [item, mode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!brandGroup.trim()) {
      setError("Please enter a Brand Group name.");
      return;
    }

    if (onSave) {
      onSave({
        id: item?.id,
        brandGroup: brandGroup.trim(),
        status: item?.status ?? true,
      });
    }
    hideModal();
  };

  const isView = mode === "view";
  const isEdit = mode === "edit";

  const title =
    mode === "add"
      ? "Create Brand Group"
      : isEdit
      ? "Edit Brand Group"
      : "Brand Group Details";

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate sx={{ width: "100%" }}>
      {/* Header with Back Arrow matching Screenshot 2: ← Create Brand Group */}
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

      {/* Input Field matching Screenshot 2 */}
      <Box sx={{ mb: 3 }}>
        <Typography sx={{ fontSize: "0.825rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.8 }}>
          Brand Group
        </Typography>
        <TextField
          fullWidth
          size="small"
          disabled={isView}
          autoFocus
          value={brandGroup}
          onChange={(e) => {
            setBrandGroup(e.target.value);
            if (error) setError("");
          }}
          error={Boolean(error)}
          placeholder=""
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "8px",
              backgroundColor: COLORS.white,
              fontSize: "0.9rem",
              "& fieldset": { borderColor: error ? COLORS.error : COLORS.search_border },
              "&:hover fieldset": { borderColor: error ? COLORS.error : COLORS.border_hover },
              "&.Mui-focused fieldset": { borderColor: error ? COLORS.error : COLORS.primary },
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
            {isEdit ? "Update Brand Group" : "Create Brand Group"}
          </Button>
        )}
      </Box>
    </Box>
  );
}
