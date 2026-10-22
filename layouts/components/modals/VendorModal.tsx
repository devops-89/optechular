"use client";

import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  Grid,
  RadioGroup,
  FormControlLabel,
  Radio,
  Switch,
  Divider,
} from "@mui/material";
import {
  ArrowBackRounded,
  CheckRounded,
  AddRounded,
  StoreRounded,
} from "@mui/icons-material";
import { useModal } from "@/store/useModal";
import { COLORS } from "@/utils/enum";
import { VendorItem, VendorModalMode, BillingMethodType } from "@/layouts/views/vendor/types";

interface VendorModalProps {
  mode: VendorModalMode;
  item?: VendorItem | null;
  onSave?: (savedItem: Partial<VendorItem>) => void;
}

export default function VendorModal({
  mode,
  item,
  onSave,
}: VendorModalProps) {
  const { hideModal } = useModal();

  const [vendorName, setVendorName] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [emailId, setEmailId] = useState("");
  const [billingMethod, setBillingMethod] = useState<BillingMethodType>("Invoice");
  const [address, setAddress] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [status, setStatus] = useState(true);
  const [errors, setErrors] = useState<{ vendorName?: string }>({});

  useEffect(() => {
    if (item && (mode === "edit" || mode === "view")) {
      setVendorName(item.vendorName || "");
      setPhoneNo(item.phoneNo || "");
      setEmailId(item.emailId || "");
      setBillingMethod(item.billingMethod || "Invoice");
      setAddress(item.address || "");
      setGstNumber(item.gstNumber || "");
      setContactPerson(item.contactPerson || "");
      setStatus(item.status ?? true);
    } else {
      setVendorName("");
      setPhoneNo("");
      setEmailId("");
      setBillingMethod("Invoice");
      setAddress("");
      setGstNumber("");
      setContactPerson("");
      setStatus(true);
    }
    setErrors({});
  }, [item, mode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!vendorName.trim()) {
      setErrors({ vendorName: "Please enter a Vendor name." });
      return;
    }

    if (onSave) {
      onSave({
        id: item?.id,
        vendorName: vendorName.trim(),
        phoneNo: phoneNo.trim(),
        emailId: emailId.trim(),
        billingMethod,
        address: address.trim(),
        gstNumber: gstNumber.trim(),
        contactPerson: contactPerson.trim(),
        status,
      });
    }
    hideModal();
  };

  const isView = mode === "view";
  const isEdit = mode === "edit";

  const title =
    mode === "add"
      ? "Create Vendor"
      : isEdit
      ? "Edit Vendor"
      : "Vendor Details";

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate sx={{ width: "100%", p: { xs: 1, sm: 2 } }}>
      {/* Header with Back Arrow */}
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

      {/* Form Fields */}
      <Grid container spacing={2.5}>
        {/* Vendor Name */}
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography
            sx={{
              fontSize: "0.82rem",
              fontWeight: 600,
              color: COLORS.text_secondary,
              mb: 0.8,
            }}
          >
            Vendor Name <span style={{ color: COLORS.error }}>*</span>
          </Typography>
          <TextField
            fullWidth
            size="small"
            disabled={isView}
            value={vendorName}
            onChange={(e) => {
              setVendorName(e.target.value);
              if (errors.vendorName) setErrors({});
            }}
            error={Boolean(errors.vendorName)}
            helperText={errors.vendorName}
            placeholder="e.g. A R ENTERPRISES"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                fontSize: "0.875rem",
              },
            }}
          />
        </Grid>

        {/* Contact Person */}
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography
            sx={{
              fontSize: "0.82rem",
              fontWeight: 600,
              color: COLORS.text_secondary,
              mb: 0.8,
            }}
          >
            Contact Person
          </Typography>
          <TextField
            fullWidth
            size="small"
            disabled={isView}
            value={contactPerson}
            onChange={(e) => setContactPerson(e.target.value)}
            placeholder="e.g. Amardeep Singh"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                fontSize: "0.875rem",
              },
            }}
          />
        </Grid>

        {/* Phone No */}
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography
            sx={{
              fontSize: "0.82rem",
              fontWeight: 600,
              color: COLORS.text_secondary,
              mb: 0.8,
            }}
          >
            Phone No
          </Typography>
          <TextField
            fullWidth
            size="small"
            disabled={isView}
            value={phoneNo}
            onChange={(e) => setPhoneNo(e.target.value)}
            placeholder="e.g. 9820125810"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                fontSize: "0.875rem",
              },
            }}
          />
        </Grid>

        {/* Email ID */}
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography
            sx={{
              fontSize: "0.82rem",
              fontWeight: 600,
              color: COLORS.text_secondary,
              mb: 0.8,
            }}
          >
            Email ID
          </Typography>
          <TextField
            fullWidth
            size="small"
            disabled={isView}
            value={emailId}
            onChange={(e) => setEmailId(e.target.value)}
            placeholder="e.g. AR.ENTERPRISES.01@GMAIL.COM"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                fontSize: "0.875rem",
              },
            }}
          />
        </Grid>

        {/* GST Number */}
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography
            sx={{
              fontSize: "0.82rem",
              fontWeight: 600,
              color: COLORS.text_secondary,
              mb: 0.8,
            }}
          >
            GST Number
          </Typography>
          <TextField
            fullWidth
            size="small"
            disabled={isView}
            value={gstNumber}
            onChange={(e) => setGstNumber(e.target.value)}
            placeholder="e.g. 03AABCA1234D1ZP"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                fontSize: "0.875rem",
              },
            }}
          />
        </Grid>

        {/* Billing Method */}
        <Grid size={{ xs: 12, sm: 6 }}>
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
            value={billingMethod}
            onChange={(e) => setBillingMethod(e.target.value as BillingMethodType)}
          >
            <FormControlLabel
              value="Invoice"
              disabled={isView}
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
              disabled={isView}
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

        {/* Address */}
        <Grid size={{ xs: 12 }}>
          <Typography
            sx={{
              fontSize: "0.82rem",
              fontWeight: 600,
              color: COLORS.text_secondary,
              mb: 0.8,
            }}
          >
            Address
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={2}
            disabled={isView}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter full vendor address..."
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                fontSize: "0.875rem",
              },
            }}
          />
        </Grid>

        {/* Status Switch (if not in view mode) */}
        {!isView && (
          <Grid size={{ xs: 12 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography sx={{ fontSize: "0.85rem", fontWeight: 600, color: COLORS.text_secondary }}>
                Status:
              </Typography>
              <Switch
                size="small"
                checked={status}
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
              <Typography sx={{ fontSize: "0.85rem", color: status ? COLORS.primary : COLORS.text_muted }}>
                {status ? "Active" : "Inactive"}
              </Typography>
            </Box>
          </Grid>
        )}
      </Grid>

      {/* Actions Footer */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: 1.5,
          pt: 3,
          mt: 2,
          borderTop: `1px solid ${COLORS.sidebar_border_light}`,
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
            {isEdit ? "Update Vendor" : "Create Vendor"}
          </Button>
        )}
      </Box>
    </Box>
  );
}
