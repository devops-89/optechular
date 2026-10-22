"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  FormControl,
  Select,
  MenuItem,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Grid,
  InputAdornment,
} from "@mui/material";
import {
  KeyboardArrowDownRounded,
  CalendarTodayRounded,
  ArrowForwardRounded,
} from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import { GrnFormData, VendorItem, BillingMethod, AgainstPO } from "./types";
import { SAMPLE_VENDORS } from "./initialData";

interface Step1VendorDetailsProps {
  formData: GrnFormData;
  onUpdate: (updated: Partial<GrnFormData>) => void;
  onNext: () => void;
}

export default function Step1VendorDetails({
  formData,
  onUpdate,
  onNext,
}: Step1VendorDetailsProps) {
  const [errors, setErrors] = useState<{ documentNo?: string; vendorId?: string }>({});

  const handleVendorSelect = (vendorId: string) => {
    const selected = SAMPLE_VENDORS.find((v) => v.id === vendorId);
    if (selected) {
      onUpdate({
        vendorId: selected.id,
        vendorName: selected.name,
        mobileNumber: selected.mobile,
        address: selected.address,
        gstNumber: selected.gstNumber,
      });
      if (errors.vendorId) {
        setErrors((prev) => ({ ...prev, vendorId: undefined }));
      }
    }
  };

  const handleValidateAndNext = () => {
    const newErrors: { documentNo?: string; vendorId?: string } = {};
    if (!formData.vendorName.trim()) {
      newErrors.vendorId = "Please select a vendor";
    }
    if (!formData.documentNo.trim()) {
      newErrors.documentNo = "Document Number is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onNext();
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3.5 }}>
      {/* Title */}
      <Typography
        variant="h6"
        sx={{
          fontWeight: 700,
          color: COLORS.text_primary,
          fontSize: "1.2rem",
          letterSpacing: "-0.01em",
        }}
      >
        Step 1
      </Typography>

      {/* Search Vendor Dropdown */}
      <Box sx={{ maxWidth: 360 }}>
        <Typography
          sx={{
            fontSize: "0.82rem",
            fontWeight: 600,
            color: COLORS.text_secondary,
            mb: 0.8,
          }}
        >
          Search Vendor
        </Typography>
        <FormControl fullWidth size="small">
          <Select
            value={formData.vendorId}
            onChange={(e) => handleVendorSelect(e.target.value)}
            IconComponent={KeyboardArrowDownRounded}
            displayEmpty
            sx={{
              backgroundColor: COLORS.white,
              borderRadius: "8px",
              fontSize: "0.875rem",
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: errors.vendorId ? COLORS.error : COLORS.sidebar_border,
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: COLORS.primary,
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: COLORS.primary,
                borderWidth: "1.5px",
              },
            }}
          >
            <MenuItem value="" disabled>
              <em>Select Vendor</em>
            </MenuItem>
            {SAMPLE_VENDORS.map((vendor) => (
              <MenuItem key={vendor.id} value={vendor.id}>
                {vendor.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        {errors.vendorId && (
          <Typography sx={{ color: COLORS.error, fontSize: "0.75rem", mt: 0.5 }}>
            {errors.vendorId}
          </Typography>
        )}
      </Box>

      {/* Auto-populated Vendor Information Row */}
      <Box
        sx={{
          py: 2,
          px: { xs: 1, md: 1.5 },
          borderRadius: "10px",
          backgroundColor: COLORS.search_bg,
          border: `1px solid ${COLORS.sidebar_border}`,
        }}
      >
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography sx={{ fontSize: "0.82rem", color: COLORS.text_secondary, fontWeight: 600, mb: 0.5 }}>
              Vendor Name
            </Typography>
            <Typography sx={{ fontSize: "0.875rem", color: COLORS.text_primary, fontWeight: 600 }}>
              {formData.vendorName || "-"}
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
            <Typography sx={{ fontSize: "0.82rem", color: COLORS.text_secondary, fontWeight: 600, mb: 0.5 }}>
              Mobile Number
            </Typography>
            <Typography sx={{ fontSize: "0.875rem", color: COLORS.text_muted, fontWeight: 500 }}>
              {formData.mobileNumber || "\u00A0"}
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Typography sx={{ fontSize: "0.82rem", color: COLORS.text_secondary, fontWeight: 600, mb: 0.5 }}>
              Address
            </Typography>
            <Typography sx={{ fontSize: "0.875rem", color: COLORS.text_muted, fontWeight: 500, lineHeight: 1.4 }}>
              {formData.address || "-"}
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
            <Typography sx={{ fontSize: "0.82rem", color: COLORS.text_secondary, fontWeight: 600, mb: 0.5 }}>
              GST Number
            </Typography>
            <Typography sx={{ fontSize: "0.875rem", color: COLORS.text_muted, fontWeight: 500 }}>
              {formData.gstNumber || "-"}
            </Typography>
          </Grid>
        </Grid>
      </Box>

      {/* Form Fields: Document No, Document Date, Billing Method, Against PO */}
      <Grid container spacing={3} sx={{ mt: 0.5 }}>
        {/* Document No * */}
        <Grid size={{ xs: 12, md: 4.5 }}>
          <Typography
            sx={{
              fontSize: "0.82rem",
              fontWeight: 600,
              color: COLORS.text_secondary,
              mb: 0.8,
            }}
          >
            Document No <span style={{ color: COLORS.error }}>*</span>
          </Typography>
          <TextField
            fullWidth
            size="small"
            value={formData.documentNo}
            placeholder="Enter Document No..."
            error={!!errors.documentNo}
            helperText={errors.documentNo}
            onChange={(e) => {
              onUpdate({ documentNo: e.target.value });
              if (errors.documentNo) {
                setErrors((prev) => ({ ...prev, documentNo: undefined }));
              }
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                fontSize: "0.875rem",
                "& fieldset": {
                  borderColor: COLORS.sidebar_border,
                },
                "&:hover fieldset": {
                  borderColor: COLORS.primary,
                },
                "&.Mui-focused fieldset": {
                  borderColor: COLORS.primary,
                  borderWidth: "1.5px",
                },
              },
            }}
          />
        </Grid>

        {/* Document Date * */}
        <Grid size={{ xs: 12, md: 4.5 }}>
          <Typography
            sx={{
              fontSize: "0.82rem",
              fontWeight: 600,
              color: COLORS.text_secondary,
              mb: 0.8,
            }}
          >
            Document Date <span style={{ color: COLORS.error }}>*</span>
          </Typography>
          <TextField
            fullWidth
            size="small"
            type="date"
            value={formData.documentDate}
            onChange={(e) => onUpdate({ documentDate: e.target.value })}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <CalendarTodayRounded sx={{ fontSize: 18, color: COLORS.text_dim }} />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                fontSize: "0.875rem",
                "& fieldset": {
                  borderColor: COLORS.sidebar_border,
                },
                "&:hover fieldset": {
                  borderColor: COLORS.primary,
                },
                "&.Mui-focused fieldset": {
                  borderColor: COLORS.primary,
                  borderWidth: "1.5px",
                },
              },
            }}
          />
        </Grid>

        {/* Billing Method * */}
        <Grid size={{ xs: 12, md: 3 }}>
          <Typography
            sx={{
              fontSize: "0.82rem",
              fontWeight: 600,
              color: COLORS.text_secondary,
              mb: 0.8,
            }}
          >
            Billing Method <span style={{ color: COLORS.error }}>*</span>
          </Typography>
          <RadioGroup
            row
            value={formData.billingMethod}
            onChange={(e) => onUpdate({ billingMethod: e.target.value as BillingMethod })}
          >
            <FormControlLabel
              value="Invoice"
              control={
                <Radio
                  size="small"
                  sx={{
                    color: COLORS.sidebar_border,
                    "&.Mui-checked": { color: COLORS.primary },
                  }}
                />
              }
              label={<Typography sx={{ fontSize: "0.875rem" }}>Invoice</Typography>}
            />
            <FormControlLabel
              value="DC"
              control={
                <Radio
                  size="small"
                  sx={{
                    color: COLORS.sidebar_border,
                    "&.Mui-checked": { color: COLORS.primary },
                  }}
                />
              }
              label={<Typography sx={{ fontSize: "0.875rem" }}>DC</Typography>}
            />
          </RadioGroup>
        </Grid>
      </Grid>

      {/* Against Purchase Order */}
      <Box sx={{ mt: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 3, flexWrap: "wrap" }}>
          <Typography
            sx={{
              fontSize: "0.875rem",
              fontWeight: 600,
              color: COLORS.text_primary,
            }}
          >
            Against Purchase Order:
          </Typography>
          <RadioGroup
            row
            value={formData.againstPO}
            onChange={(e) => onUpdate({ againstPO: e.target.value as AgainstPO })}
          >
            <FormControlLabel
              value="Yes"
              control={
                <Radio
                  size="small"
                  sx={{
                    color: COLORS.sidebar_border,
                    "&.Mui-checked": { color: COLORS.primary },
                  }}
                />
              }
              label={<Typography sx={{ fontSize: "0.875rem" }}>Yes</Typography>}
            />
            <FormControlLabel
              value="No"
              control={
                <Radio
                  size="small"
                  sx={{
                    color: COLORS.sidebar_border,
                    "&.Mui-checked": { color: COLORS.primary },
                  }}
                />
              }
              label={<Typography sx={{ fontSize: "0.875rem" }}>No</Typography>}
            />
          </RadioGroup>
        </Box>

        {/* Optional PO Number if Yes is selected */}
        {formData.againstPO === "Yes" && (
          <Box sx={{ mt: 2, maxWidth: 360 }}>
            <Typography
              sx={{
                fontSize: "0.82rem",
                fontWeight: 600,
                color: COLORS.text_secondary,
                mb: 0.8,
              }}
            >
              Purchase Order Number <span style={{ color: COLORS.error }}>*</span>
            </Typography>
            <TextField
              fullWidth
              size="small"
              placeholder="e.g. PO-2026-089"
              value={formData.poNumber || ""}
              onChange={(e) => onUpdate({ poNumber: e.target.value })}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  fontSize: "0.875rem",
                },
              }}
            />
          </Box>
        )}
      </Box>

      {/* Bottom Actions */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 4, pt: 2, borderTop: `1px solid ${COLORS.sidebar_border_light}` }}>
        <Button
          variant="contained"
          onClick={handleValidateAndNext}
          endIcon={<ArrowForwardRounded sx={{ fontSize: 18 }} />}
          sx={{
            backgroundColor: COLORS.primary,
            color: COLORS.white,
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.875rem",
            borderRadius: "8px",
            px: 3.5,
            py: 1,
            boxShadow: `0 2px 8px ${COLORS.primary_glow}`,
            "&:hover": {
              backgroundColor: COLORS.primary_hover,
            },
          }}
        >
          Next
        </Button>
      </Box>
    </Box>
  );
}
