"use client";

import React, { useState } from "react";
import Wrapper from "../../../../components/Wrapper";
import {
  Box,
  Card,
  Typography,
  TextField,
  Button,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import { ArrowBackRounded, CheckCircleRounded } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { COLORS } from "@/utils/enum";

export default function CreateBrandCategoryView() {
  const router = useRouter();
  const [brandCategory, setBrandCategory] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successSnackbar, setSuccessSnackbar] = useState(false);

  const handleBack = () => {
    router.push("/dashboard/other-masters/brand-category");
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();

    if (!brandCategory.trim()) {
      setErrorMessage("Please enter a Brand Category name.");
      return;
    }

    setErrorMessage("");
    setSuccessSnackbar(true);

    setTimeout(() => {
      router.push("/dashboard/other-masters/brand-category");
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
          {/* Header matching Screenshot 1: ← Create Brand Category */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3.5 }}>
            <IconButton
              onClick={handleBack}
              size="small"
              aria-label="Back to brand categories"
              sx={{
                color: COLORS.text_primary,
                p: 0.5,
                borderRadius: "8px",
                "&:hover": {
                  backgroundColor: COLORS.hover_bg,
                },
              }}
            >
              <ArrowBackRounded sx={{ fontSize: 24 }} />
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
              Create Brand Category
            </Typography>
          </Box>

          {/* Form */}
          <Box
            component="form"
            onSubmit={handleCreate}
            noValidate
            sx={{ display: "flex", flexDirection: "column", gap: 3.5 }}
          >
            {/* Brand Category Input matching Screenshot 1 */}
            <Box>
              <Typography
                sx={{
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: COLORS.text_secondary,
                  mb: 1,
                }}
              >
                Brand Category
              </Typography>
              <TextField
                fullWidth
                size="small"
                value={brandCategory}
                onChange={(e) => {
                  setBrandCategory(e.target.value);
                  if (errorMessage) setErrorMessage("");
                }}
                placeholder="e.g. Summer Tournament 2023"
                autoFocus
                error={Boolean(errorMessage)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    backgroundColor: COLORS.white,
                    fontSize: "0.9rem",
                    "& fieldset": {
                      borderColor: errorMessage ? COLORS.error : COLORS.search_border,
                    },
                    "&:hover fieldset": {
                      borderColor: errorMessage ? COLORS.error : COLORS.border_hover,
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: errorMessage ? COLORS.error : COLORS.primary,
                    },
                  },
                  "& .MuiInputBase-input::placeholder": {
                    color: COLORS.text_placeholder,
                    opacity: 1,
                  },
                }}
              />
            </Box>

            {/* Bottom Right Create Brand Category Button matching Screenshot 1 */}
            <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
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
                Create Brand Category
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
            Brand Category created successfully!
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
