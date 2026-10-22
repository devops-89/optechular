"use client";

import React, { useState } from "react";
import Wrapper from "../../../../components/Wrapper";
import {
  Box,
  Card,
  Typography,
  TextField,
  FormControl,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Button,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import {
  ArrowBackRounded,
  KeyboardArrowDownRounded,
  CheckCircleRounded,
} from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { COLORS } from "@/utils/enum";
import { BRAND_GROUPS, BRAND_CATEGORIES } from "../initialData";

export default function CreateBrandView() {
  const router = useRouter();

  const [brandName, setBrandName] = useState("");
  const [contactLens, setContactLens] = useState(false);
  const [opticalLens, setOpticalLens] = useState(false);
  const [frame, setFrame] = useState(false);
  const [accessories, setAccessories] = useState(false);
  const [brandGroup, setBrandGroup] = useState("");
  const [brandCategory, setBrandCategory] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const [successSnackbar, setSuccessSnackbar] = useState(false);

  const availableGroups = BRAND_GROUPS.filter((g) => g !== "All Brand Groups");
  const availableCategories = BRAND_CATEGORIES.filter((c) => c !== "All Brand Categories");

  const handleBack = () => {
    router.push("/dashboard/product-master/brand");
  };

  const handleCreateBrand = (e: React.FormEvent) => {
    e.preventDefault();

    if (!brandName.trim()) {
      setErrorMessage("Please enter a Brand Name.");
      return;
    }
    if (!brandGroup) {
      setErrorMessage("Please select a Brand Group.");
      return;
    }
    if (!brandCategory) {
      setErrorMessage("Please select a Brand Category.");
      return;
    }

    setErrorMessage("");
    setSuccessSnackbar(true);

    setTimeout(() => {
      router.push("/dashboard/product-master/brand");
    }, 1200);
  };

  return (
    <Wrapper>
      <Box sx={{ maxWidth: 1000, mx: "auto", pb: 5 }}>
        <Card
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 4, md: 5 },
            borderRadius: "14px",
            backgroundColor: COLORS.white,
            border: `1px solid ${COLORS.sidebar_border}`,
            boxShadow: `0 2px 12px ${COLORS.sidebar_shadow}`,
          }}
        >
          {/* Header matching screenshot: ← Create New Brand */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3.5 }}>
            <IconButton
              onClick={handleBack}
              size="small"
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
              variant="h5"
              sx={{
                fontWeight: 700,
                color: COLORS.text_primary,
                fontSize: "1.35rem",
                letterSpacing: "-0.01em",
              }}
            >
              Create New Brand
            </Typography>
          </Box>

          {/* Form */}
          <Box component="form" onSubmit={handleCreateBrand} noValidate sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {/* Brand Name Input */}
            <Box>
              <Typography sx={{ fontSize: "0.825rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.8 }}>
                Brand Name
              </Typography>
              <TextField
                fullWidth
                size="small"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder=""
                autoFocus
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    backgroundColor: COLORS.white,
                    fontSize: "0.9rem",
                    "& fieldset": {
                      borderColor: COLORS.search_border,
                    },
                    "&:hover fieldset": {
                      borderColor: COLORS.border_hover,
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: COLORS.primary,
                    },
                  },
                }}
              />
            </Box>

            {/* Checkboxes Row matching screenshot: Contact Lens, Optical Lens, Frame, Accessories */}
            <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: { xs: 1.5, sm: 3 } }}>
              <FormControlLabel
                control={
                  <Checkbox
                    size="small"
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
                  value={brandGroup}
                  onChange={(e) => setBrandGroup(e.target.value)}
                  displayEmpty
                  IconComponent={KeyboardArrowDownRounded}
                  sx={{
                    borderRadius: "8px",
                    backgroundColor: COLORS.white,
                    fontSize: "0.875rem",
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
                  value={brandCategory}
                  onChange={(e) => setBrandCategory(e.target.value)}
                  displayEmpty
                  IconComponent={KeyboardArrowDownRounded}
                  sx={{
                    borderRadius: "8px",
                    backgroundColor: COLORS.white,
                    fontSize: "0.875rem",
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

            {/* Submit Button at Bottom Right matching screenshot */}
            <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
              <Button
                type="submit"
                variant="contained"
                sx={{
                  backgroundColor: COLORS.primary,
                  color: COLORS.white,
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  borderRadius: "8px",
                  px: 3.5,
                  py: 1.1,
                  boxShadow: `0 2px 8px ${COLORS.primary_glow}`,
                  "&:hover": {
                    backgroundColor: COLORS.primary_hover,
                    boxShadow: `0 4px 12px ${COLORS.primary_glow}`,
                  },
                }}
              >
                Create Brand
              </Button>
            </Box>
          </Box>
        </Card>

        {/* Success Snackbar */}
        <Snackbar
          open={successSnackbar}
          autoHideDuration={3000}
          onClose={() => setSuccessSnackbar(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <Alert
            onClose={() => setSuccessSnackbar(false)}
            severity="success"
            icon={<CheckCircleRounded fontSize="inherit" />}
            sx={{
              backgroundColor: COLORS.white,
              color: COLORS.text_primary,
              boxShadow: `0 4px 20px ${COLORS.sidebar_shadow}`,
              border: `1px solid ${COLORS.sidebar_border}`,
              borderRadius: "10px",
              fontWeight: 500,
              "& .MuiAlert-icon": {
                color: COLORS.status_online,
              },
            }}
          >
            Brand created successfully!
          </Alert>
        </Snackbar>

        {/* Error Snackbar */}
        <Snackbar
          open={Boolean(errorMessage)}
          autoHideDuration={4000}
          onClose={() => setErrorMessage("")}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <Alert
            onClose={() => setErrorMessage("")}
            severity="error"
            sx={{
              backgroundColor: COLORS.white,
              color: COLORS.text_primary,
              boxShadow: `0 4px 20px ${COLORS.sidebar_shadow}`,
              border: `1px solid ${COLORS.sidebar_border}`,
              borderRadius: "10px",
              fontWeight: 500,
              "& .MuiAlert-icon": {
                color: COLORS.error,
              },
            }}
          >
            {errorMessage}
          </Alert>
        </Snackbar>
      </Box>
    </Wrapper>
  );
}
