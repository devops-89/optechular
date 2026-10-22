"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Wrapper from "@/layouts/components/Wrapper";
import {
  Box,
  Card,
  Typography,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Grid,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Checkbox,
  Snackbar,
  Alert,
  CircularProgress,
  Autocomplete,
} from "@mui/material";
import {
  CheckCircleRounded,
  SaveRounded,
  VerifiedRounded,
} from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import {
  CreateVendorFormData,
  VendorType,
  GstinStatus,
  ReverseChargesApplicable,
  BillingMethodType,
} from "./types";
import AddVendorHeader from "./AddVendorHeader";

const INITIAL_FORM_DATA: CreateVendorFormData = {
  vendorType: "Indian",
  gstinStatus: "Registered",
  gstNumber: "",
  panNumber: "",
  isGstVerified: false,
  legalName: "",
  address1: "",
  address2: "",
  landmark: "",
  pinCode: "",
  city: "",
  state: "",
  country: "India",
  email: "",
  whatsAppGroupId: "",
  mobileCode: "+91",
  mobileNumber: "",
  telephone: "",
  isReverseChargesApplicable: "No",
  billingMethod: "Invoice",
  isServiceProvider: false,
};

const INDIAN_STATES = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

export default function CreateVendorView() {
  const router = useRouter();
  const [formData, setFormData] = useState<CreateVendorFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isVerifyingGst, setIsVerifyingGst] = useState(false);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: "success" | "error" | "info" }>({
    open: false,
    message: "",
    severity: "success",
  });

  const handleChange = (fields: Partial<CreateVendorFormData>) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  const handleVerifyGst = () => {
    const gst = formData.gstNumber.trim().toUpperCase();
    if (!gst) {
      setErrors((prev) => ({ ...prev, gstNumber: "Please enter GSTIN to verify" }));
      return;
    }
    if (gst.length !== 15) {
      setErrors((prev) => ({ ...prev, gstNumber: "GSTIN must be 15 characters" }));
      return;
    }

    setIsVerifyingGst(true);
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.gstNumber;
      return copy;
    });

    setTimeout(() => {
      setIsVerifyingGst(false);
      // Auto-extract PAN from GST (characters 3-12)
      const extractedPan = gst.substring(2, 12);
      setFormData((prev) => ({
        ...prev,
        gstNumber: gst,
        panNumber: prev.panNumber || extractedPan,
        isGstVerified: true,
      }));
      setSnackbar({
        open: true,
        message: "GSTIN verified successfully! PAN auto-populated.",
        severity: "success",
      });
    }, 800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.legalName.trim()) {
      newErrors.legalName = "Legal Name is required";
    }
    if (formData.gstinStatus === "Registered" && !formData.gstNumber.trim()) {
      newErrors.gstNumber = "GST Number is required for registered vendors";
    }
    if (!formData.address1.trim()) {
      newErrors.address1 = "Address 1 is required";
    }
    if (!formData.pinCode.trim()) {
      newErrors.pinCode = "Pin Code is required";
    }
    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }
    if (!formData.state.trim()) {
      newErrors.state = "State is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSnackbar({
        open: true,
        message: "Please fill in all mandatory fields marked with *",
        severity: "error",
      });
      return;
    }

    setErrors({});
    setSnackbar({
      open: true,
      message: `Vendor "${formData.legalName}" created successfully!`,
      severity: "success",
    });

    setTimeout(() => {
      router.push("/dashboard/vendor");
    }, 1200);
  };

  // Card standard styling
  const sectionCardSx = {
    p: { xs: 2.5, sm: 3 },
    borderRadius: "14px",
    backgroundColor: COLORS.white,
    border: `1px solid ${COLORS.sidebar_border}`,
    boxShadow: `0 2px 10px ${COLORS.sidebar_shadow}`,
    display: "flex",
    flexDirection: "column",
    gap: 2.5,
  };

  const sectionTitleSx = {
    fontWeight: 700,
    color: COLORS.text_primary,
    fontSize: "1.05rem",
    letterSpacing: "-0.01em",
  };

  const labelSx = {
    fontSize: "0.82rem",
    fontWeight: 600,
    color: COLORS.text_secondary,
    mb: 0.8,
  };

  return (
    <Wrapper>
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        sx={{ maxWidth: 1200, mx: "auto", pb: 6, display: "flex", flexDirection: "column", gap: 3 }}
      >
        {/* Header */}
        <AddVendorHeader />

        {/* Section 1: Vendor Information */}
        <Card elevation={0} sx={sectionCardSx}>
          <Typography variant="h6" sx={sectionTitleSx}>
            Vendor Information
          </Typography>

          <Box>
            <Typography sx={labelSx}>Vendor Type</Typography>
            <RadioGroup
              row
              value={formData.vendorType}
              onChange={(e) => handleChange({ vendorType: e.target.value as VendorType })}
            >
              <FormControlLabel
                value="Indian"
                control={
                  <Radio
                    size="small"
                    sx={{
                      color: COLORS.sidebar_border,
                      "&.Mui-checked": { color: COLORS.primary },
                    }}
                  />
                }
                label={<Typography sx={{ fontSize: "0.875rem" }}>Indian</Typography>}
              />
              <FormControlLabel
                value="International"
                control={
                  <Radio
                    size="small"
                    sx={{
                      color: COLORS.sidebar_border,
                      "&.Mui-checked": { color: COLORS.primary },
                    }}
                  />
                }
                label={<Typography sx={{ fontSize: "0.875rem" }}>International</Typography>}
              />
            </RadioGroup>
          </Box>
        </Card>

        {/* Section 2: GST Details */}
        <Card elevation={0} sx={sectionCardSx}>
          <Typography variant="h6" sx={sectionTitleSx}>
            GST Details
          </Typography>

          {/* GSTIN Status */}
          <Box>
            <Typography sx={labelSx}>
              GSTIN Status <span style={{ color: COLORS.error }}>*</span>
            </Typography>
            <RadioGroup
              row
              value={formData.gstinStatus}
              onChange={(e) => handleChange({ gstinStatus: e.target.value as GstinStatus })}
              sx={{ gap: 2 }}
            >
              <FormControlLabel
                value="Registered"
                control={
                  <Radio
                    size="small"
                    sx={{
                      color: COLORS.sidebar_border,
                      "&.Mui-checked": { color: COLORS.primary },
                    }}
                  />
                }
                label={<Typography sx={{ fontSize: "0.875rem" }}>Registered</Typography>}
              />
              <FormControlLabel
                value="Unregistered"
                control={
                  <Radio
                    size="small"
                    sx={{
                      color: COLORS.sidebar_border,
                      "&.Mui-checked": { color: COLORS.primary },
                    }}
                  />
                }
                label={<Typography sx={{ fontSize: "0.875rem" }}>Unregistered</Typography>}
              />
              <FormControlLabel
                value="Composite"
                control={
                  <Radio
                    size="small"
                    sx={{
                      color: COLORS.sidebar_border,
                      "&.Mui-checked": { color: COLORS.primary },
                    }}
                  />
                }
                label={<Typography sx={{ fontSize: "0.875rem" }}>Composite</Typography>}
              />
            </RadioGroup>
          </Box>

          {/* GST Number and PAN Number Row */}
          <Grid container spacing={3}>
            {/* GST Number */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography sx={labelSx}>
                GST Number {formData.gstinStatus === "Registered" && <span style={{ color: COLORS.error }}>*</span>}
              </Typography>
              <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Enter GSTIN"
                  value={formData.gstNumber}
                  onChange={(e) => {
                    handleChange({ gstNumber: e.target.value.toUpperCase(), isGstVerified: false });
                    if (errors.gstNumber) {
                      setErrors((prev) => {
                        const copy = { ...prev };
                        delete copy.gstNumber;
                        return copy;
                      });
                    }
                  }}
                  error={Boolean(errors.gstNumber)}
                  helperText={errors.gstNumber}
                  slotProps={{
                    input: {
                      endAdornment: formData.isGstVerified ? (
                        <VerifiedRounded sx={{ color: COLORS.primary, fontSize: 20 }} />
                      ) : undefined,
                    },
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                      fontSize: "0.875rem",
                    },
                  }}
                />
                <Button
                  variant="contained"
                  onClick={handleVerifyGst}
                  disabled={isVerifyingGst}
                  sx={{
                    backgroundColor: COLORS.primary,
                    color: COLORS.white,
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: "0.875rem",
                    borderRadius: "8px",
                    px: 3,
                    py: 0.9,
                    minWidth: 85,
                    boxShadow: `0 2px 8px ${COLORS.primary_glow}`,
                    "&:hover": {
                      backgroundColor: COLORS.primary_hover,
                    },
                  }}
                >
                  {isVerifyingGst ? <CircularProgress size={20} color="inherit" /> : "Verify"}
                </Button>
              </Box>
            </Grid>

            {/* PAN Number */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography sx={labelSx}>
                PAN Number <span style={{ color: COLORS.error }}>*</span>
              </Typography>
              <TextField
                fullWidth
                size="small"
                placeholder="Enter PAN Number"
                value={formData.panNumber}
                onChange={(e) => handleChange({ panNumber: e.target.value.toUpperCase() })}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    fontSize: "0.875rem",
                  },
                }}
              />
            </Grid>
          </Grid>
        </Card>

        {/* Section 3: Vendor Details */}
        <Card elevation={0} sx={sectionCardSx}>
          <Typography variant="h6" sx={sectionTitleSx}>
            Vendor Details
          </Typography>

          {/* Legal Name */}
          <Box>
            <Typography sx={labelSx}>
              Legal Name <span style={{ color: COLORS.error }}>*</span>
            </Typography>
            <TextField
              fullWidth
              size="small"
              placeholder="Enter Legal Name"
              value={formData.legalName}
              onChange={(e) => {
                handleChange({ legalName: e.target.value });
                if (errors.legalName) {
                  setErrors((prev) => {
                    const copy = { ...prev };
                    delete copy.legalName;
                    return copy;
                  });
                }
              }}
              error={Boolean(errors.legalName)}
              helperText={errors.legalName}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  fontSize: "0.875rem",
                },
              }}
            />
          </Box>

          {/* Address 1 & Address 2 */}
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography sx={labelSx}>
                Address 1 <span style={{ color: COLORS.error }}>*</span>
              </Typography>
              <TextField
                fullWidth
                size="small"
                placeholder="Enter Address 1"
                value={formData.address1}
                onChange={(e) => {
                  handleChange({ address1: e.target.value });
                  if (errors.address1) {
                    setErrors((prev) => {
                      const copy = { ...prev };
                      delete copy.address1;
                      return copy;
                    });
                  }
                }}
                error={Boolean(errors.address1)}
                helperText={errors.address1}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    fontSize: "0.875rem",
                  },
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography sx={labelSx}>Address 2</Typography>
              <TextField
                fullWidth
                size="small"
                placeholder="Enter Address 2"
                value={formData.address2}
                onChange={(e) => handleChange({ address2: e.target.value })}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    fontSize: "0.875rem",
                  },
                }}
              />
            </Grid>
          </Grid>

          {/* Landmark & Pin Code */}
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography sx={labelSx}>Landmark</Typography>
              <TextField
                fullWidth
                size="small"
                placeholder="Enter Landmark"
                value={formData.landmark}
                onChange={(e) => handleChange({ landmark: e.target.value })}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    fontSize: "0.875rem",
                  },
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography sx={labelSx}>
                Pin Code <span style={{ color: COLORS.error }}>*</span>
              </Typography>
              <TextField
                fullWidth
                size="small"
                placeholder="Enter PIN Code"
                value={formData.pinCode}
                onChange={(e) => {
                  handleChange({ pinCode: e.target.value });
                  if (errors.pinCode) {
                    setErrors((prev) => {
                      const copy = { ...prev };
                      delete copy.pinCode;
                      return copy;
                    });
                  }
                }}
                error={Boolean(errors.pinCode)}
                helperText={errors.pinCode}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    fontSize: "0.875rem",
                  },
                }}
              />
            </Grid>
          </Grid>

          {/* City & State */}
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography sx={labelSx}>
                City <span style={{ color: COLORS.error }}>*</span>
              </Typography>
              <TextField
                fullWidth
                size="small"
                placeholder="Enter City"
                value={formData.city}
                onChange={(e) => {
                  handleChange({ city: e.target.value });
                  if (errors.city) {
                    setErrors((prev) => {
                      const copy = { ...prev };
                      delete copy.city;
                      return copy;
                    });
                  }
                }}
                error={Boolean(errors.city)}
                helperText={errors.city}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    fontSize: "0.875rem",
                  },
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography sx={labelSx}>
                State <span style={{ color: COLORS.error }}>*</span>
              </Typography>
              <Autocomplete
                freeSolo
                options={INDIAN_STATES}
                value={formData.state}
                onChange={(_, newValue) => {
                  const val = newValue || "";
                  handleChange({ state: val });
                  if (errors.state && val) {
                    setErrors((prev) => {
                      const copy = { ...prev };
                      delete copy.state;
                      return copy;
                    });
                  }
                }}
                onInputChange={(_, newInputValue) => {
                  handleChange({ state: newInputValue });
                  if (errors.state && newInputValue.trim()) {
                    setErrors((prev) => {
                      const copy = { ...prev };
                      delete copy.state;
                      return copy;
                    });
                  }
                }}
                slotProps={{
                  popper: {
                    placement: "bottom-start",
                  },
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    size="small"
                    placeholder="Enter State"
                    error={Boolean(errors.state)}
                    helperText={errors.state}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "8px",
                        fontSize: "0.875rem",
                        backgroundColor: COLORS.white,
                      },
                    }}
                  />
                )}
              />
            </Grid>
          </Grid>

          {/* Country */}
          <Box sx={{ maxWidth: { xs: "100%", md: "calc(50% - 12px)" } }}>
            <Typography sx={labelSx}>
              Country <span style={{ color: COLORS.error }}>*</span>
            </Typography>
            <FormControl fullWidth size="small">
              <Select
                value={formData.country}
                onChange={(e) => handleChange({ country: e.target.value })}
                MenuProps={{
                  anchorOrigin: { vertical: "bottom", horizontal: "left" },
                  transformOrigin: { vertical: "top", horizontal: "left" },
                }}
                sx={{ borderRadius: "8px", fontSize: "0.875rem" }}
              >
                <MenuItem value="India">India</MenuItem>
                <MenuItem value="United States">United States</MenuItem>
                <MenuItem value="United Kingdom">United Kingdom</MenuItem>
                <MenuItem value="United Arab Emirates">United Arab Emirates</MenuItem>
                <MenuItem value="Singapore">Singapore</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Card>

        {/* Section 4: Contact Information */}
        <Card elevation={0} sx={sectionCardSx}>
          <Typography variant="h6" sx={sectionTitleSx}>
            Contact Information
          </Typography>

          {/* Email & WhatsApp Group Id */}
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography sx={labelSx}>Email</Typography>
              <TextField
                fullWidth
                size="small"
                type="email"
                placeholder="Enter Email"
                value={formData.email}
                onChange={(e) => handleChange({ email: e.target.value })}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    fontSize: "0.875rem",
                  },
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography sx={labelSx}>WhatsApp Group Id</Typography>
              <TextField
                fullWidth
                size="small"
                placeholder="Enter WhatsApp Group Id"
                value={formData.whatsAppGroupId}
                onChange={(e) => handleChange({ whatsAppGroupId: e.target.value })}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    fontSize: "0.875rem",
                  },
                }}
              />
            </Grid>
          </Grid>

          {/* Mobile Number & Telephone */}
          <Grid container spacing={3}>
            {/* Mobile Number with Code Dropdown */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography sx={labelSx}>Mobile Number</Typography>
              <Box sx={{ display: "flex", gap: 1.5 }}>
                <FormControl size="small" sx={{ width: 140 }}>
                  <InputLabel id="code-label" sx={{ fontSize: "0.82rem" }}>
                    Code
                  </InputLabel>
                  <Select
                    labelId="code-label"
                    label="Code"
                    value={formData.mobileCode}
                    onChange={(e) => handleChange({ mobileCode: e.target.value })}
                    MenuProps={{
                      anchorOrigin: { vertical: "bottom", horizontal: "left" },
                      transformOrigin: { vertical: "top", horizontal: "left" },
                    }}
                    sx={{ borderRadius: "8px", fontSize: "0.85rem" }}
                  >
                    <MenuItem value="+91">India (+91)</MenuItem>
                    <MenuItem value="+1">USA (+1)</MenuItem>
                    <MenuItem value="+44">UK (+44)</MenuItem>
                    <MenuItem value="+971">UAE (+971)</MenuItem>
                  </Select>
                </FormControl>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Enter Mobile Number"
                  value={formData.mobileNumber}
                  onChange={(e) => handleChange({ mobileNumber: e.target.value })}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                      fontSize: "0.875rem",
                    },
                  }}
                />
              </Box>
            </Grid>

            {/* Telephone */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography sx={labelSx}>Telephone</Typography>
              <TextField
                fullWidth
                size="small"
                placeholder="Enter Telephone"
                value={formData.telephone}
                onChange={(e) => handleChange({ telephone: e.target.value })}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    fontSize: "0.875rem",
                  },
                }}
              />
            </Grid>
          </Grid>
        </Card>

        {/* Section 5: Billing Details */}
        <Card elevation={0} sx={sectionCardSx}>
          <Typography variant="h6" sx={sectionTitleSx}>
            Billing Details
          </Typography>

          <Grid container spacing={3}>
            {/* IsReverse Charges Applicable */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography sx={labelSx}>
                IsReverse Charges Applicable <span style={{ color: COLORS.error }}>*</span>
              </Typography>
              <RadioGroup
                row
                value={formData.isReverseChargesApplicable}
                onChange={(e) =>
                  handleChange({
                    isReverseChargesApplicable: e.target.value as ReverseChargesApplicable,
                  })
                }
              >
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
              </RadioGroup>
            </Grid>

            {/* Billing Method */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography sx={labelSx}>
                Billing Method <span style={{ color: COLORS.error }}>*</span>
              </Typography>
              <RadioGroup
                row
                value={formData.billingMethod}
                onChange={(e) =>
                  handleChange({
                    billingMethod: e.target.value as BillingMethodType,
                  })
                }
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
                  value="Delivery Challan (DC)"
                  control={
                    <Radio
                      size="small"
                      sx={{
                        color: COLORS.sidebar_border,
                        "&.Mui-checked": { color: COLORS.primary },
                      }}
                    />
                  }
                  label={<Typography sx={{ fontSize: "0.875rem" }}>Delivery Challan (DC)</Typography>}
                />
              </RadioGroup>
            </Grid>
          </Grid>

          {/* Is Service Provider? */}
          <Box sx={{ mt: 1 }}>
            <FormControlLabel
              control={
                <Checkbox
                  size="small"
                  checked={formData.isServiceProvider}
                  onChange={(e) => handleChange({ isServiceProvider: e.target.checked })}
                  sx={{
                    color: COLORS.sidebar_border,
                    "&.Mui-checked": { color: COLORS.primary },
                  }}
                />
              }
              label={
                <Typography sx={{ fontSize: "0.875rem", color: COLORS.text_secondary }}>
                  Is Service Provider?
                </Typography>
              }
            />
          </Box>
        </Card>

        {/* Action Buttons */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: 2,
            pt: 2,
          }}
        >
          <Button
            variant="outlined"
            onClick={() => router.push("/dashboard/vendor")}
            sx={{
              borderColor: COLORS.sidebar_border,
              color: COLORS.text_secondary,
              textTransform: "none",
              fontWeight: 600,
              fontSize: "0.875rem",
              borderRadius: "8px",
              px: 3.5,
              py: 0.9,
              backgroundColor: COLORS.white,
              "&:hover": {
                borderColor: COLORS.border_hover,
                backgroundColor: COLORS.search_bg,
              },
            }}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            variant="contained"
            startIcon={<CheckCircleRounded sx={{ fontSize: 18 }} />}
            sx={{
              backgroundColor: COLORS.primary,
              color: COLORS.white,
              textTransform: "none",
              fontWeight: 600,
              fontSize: "0.875rem",
              borderRadius: "8px",
              px: 4,
              py: 0.9,
              boxShadow: `0 2px 8px ${COLORS.primary_glow}`,
              "&:hover": {
                backgroundColor: COLORS.primary_hover,
                boxShadow: `0 4px 12px ${COLORS.primary_glow}`,
              },
            }}
          >
            Save Vendor
          </Button>
        </Box>

        {/* Toast Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <Alert
            severity={snackbar.severity}
            onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
            sx={{
              borderRadius: "10px",
              boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
              fontWeight: 500,
            }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </Wrapper>
  );
}
