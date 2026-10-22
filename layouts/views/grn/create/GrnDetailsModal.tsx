"use client";

import React from "react";
import { Box, Typography, Grid, Divider, Button, Chip } from "@mui/material";
import {
  StoreRounded,
  ReceiptLongRounded,
  CloseRounded,
  CheckCircleOutlineRounded,
} from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import { useModal } from "@/store/useModal";
import { GrnFormData } from "./types";

interface GrnDetailsModalProps {
  formData: GrnFormData;
}

export default function GrnDetailsModal({ formData }: GrnDetailsModalProps) {
  const { hideModal } = useModal();

  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return "-";
    if (dateStr.includes("/")) return dateStr;
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dateStr;
  };

  return (
    <Box sx={{ p: { xs: 1, sm: 2 } }}>
      {/* Title */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 3,
          pb: 2,
          borderBottom: `1px solid ${COLORS.sidebar_border}`,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: "10px",
              backgroundColor: COLORS.primary_light,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: COLORS.primary,
            }}
          >
            <ReceiptLongRounded />
          </Box>
          <Box>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: COLORS.text_primary, fontSize: "1.15rem" }}
            >
              GRN Details Overview
            </Typography>
            <Typography sx={{ fontSize: "0.8rem", color: COLORS.text_muted }}>
              Full summary of vendor, document, and processing configuration
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Section 1: Vendor Details */}
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
          <StoreRounded sx={{ color: COLORS.primary, fontSize: 20 }} />
          <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", color: COLORS.text_primary }}>
            Vendor Information
          </Typography>
        </Box>
        <Box
          sx={{
            p: 2,
            borderRadius: "10px",
            backgroundColor: COLORS.search_bg,
            border: `1px solid ${COLORS.sidebar_border}`,
          }}
        >
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography sx={{ fontSize: "0.78rem", color: COLORS.text_muted, fontWeight: 500 }}>
                Vendor Name
              </Typography>
              <Typography sx={{ fontSize: "0.9rem", color: COLORS.text_primary, fontWeight: 600 }}>
                {formData.vendorName || "Not Selected"}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography sx={{ fontSize: "0.78rem", color: COLORS.text_muted, fontWeight: 500 }}>
                GST Number
              </Typography>
              <Typography sx={{ fontSize: "0.9rem", color: COLORS.text_primary, fontWeight: 600 }}>
                {formData.gstNumber || "N/A"}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography sx={{ fontSize: "0.78rem", color: COLORS.text_muted, fontWeight: 500 }}>
                Mobile Number
              </Typography>
              <Typography sx={{ fontSize: "0.9rem", color: COLORS.text_primary, fontWeight: 500 }}>
                {formData.mobileNumber || "N/A"}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography sx={{ fontSize: "0.78rem", color: COLORS.text_muted, fontWeight: 500 }}>
                Address
              </Typography>
              <Typography sx={{ fontSize: "0.9rem", color: COLORS.text_primary, fontWeight: 500 }}>
                {formData.address || "N/A"}
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Box>

      {/* Section 2: Document Details */}
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
          <ReceiptLongRounded sx={{ color: COLORS.primary, fontSize: 20 }} />
          <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", color: COLORS.text_primary }}>
            Document & Processing
          </Typography>
        </Box>
        <Box
          sx={{
            p: 2,
            borderRadius: "10px",
            backgroundColor: COLORS.search_bg,
            border: `1px solid ${COLORS.sidebar_border}`,
          }}
        >
          <Grid container spacing={2}>
            <Grid size={{ xs: 6, sm: 3 }}>
              <Typography sx={{ fontSize: "0.78rem", color: COLORS.text_muted, fontWeight: 500 }}>
                Document No
              </Typography>
              <Typography sx={{ fontSize: "0.9rem", color: COLORS.text_primary, fontWeight: 600 }}>
                {formData.documentNo || "N/A"}
              </Typography>
            </Grid>
            <Grid size={{ xs: 6, sm: 3 }}>
              <Typography sx={{ fontSize: "0.78rem", color: COLORS.text_muted, fontWeight: 500 }}>
                Document Date
              </Typography>
              <Typography sx={{ fontSize: "0.9rem", color: COLORS.text_primary, fontWeight: 600 }}>
                {formatDisplayDate(formData.documentDate)}
              </Typography>
            </Grid>
            <Grid size={{ xs: 6, sm: 3 }}>
              <Typography sx={{ fontSize: "0.78rem", color: COLORS.text_muted, fontWeight: 500 }}>
                Billing Method
              </Typography>
              <Chip
                label={formData.billingMethod}
                size="small"
                sx={{
                  mt: 0.5,
                  backgroundColor: COLORS.active_bg,
                  color: COLORS.primary,
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  border: `1px solid ${COLORS.active_border}`,
                }}
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 3 }}>
              <Typography sx={{ fontSize: "0.78rem", color: COLORS.text_muted, fontWeight: 500 }}>
                Against PO
              </Typography>
              <Typography sx={{ fontSize: "0.9rem", color: COLORS.text_primary, fontWeight: 600, mt: 0.5 }}>
                {formData.againstPO} {formData.poNumber ? `(${formData.poNumber})` : ""}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography sx={{ fontSize: "0.78rem", color: COLORS.text_muted, fontWeight: 500 }}>
                Selected Product Type
              </Typography>
              <Typography sx={{ fontSize: "0.9rem", color: COLORS.primary, fontWeight: 600 }}>
                {formData.productType}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography sx={{ fontSize: "0.78rem", color: COLORS.text_muted, fontWeight: 500 }}>
                Entry Mode
              </Typography>
              <Typography sx={{ fontSize: "0.9rem", color: COLORS.text_primary, fontWeight: 600 }}>
                {formData.entryMode}
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Box>

      {/* Footer */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1.5, mt: 3 }}>
        <Button
          variant="contained"
          onClick={hideModal}
          sx={{
            backgroundColor: COLORS.primary,
            color: COLORS.white,
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "8px",
            px: 3,
            "&:hover": {
              backgroundColor: COLORS.primary_hover,
            },
          }}
        >
          Close
        </Button>
      </Box>
    </Box>
  );
}
