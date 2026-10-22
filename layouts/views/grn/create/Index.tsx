"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Wrapper from "../../../components/Wrapper";
import {
  Box,
  Card,
  Snackbar,
  Alert,
  Stepper,
  Step,
  StepLabel,
} from "@mui/material";
import { COLORS } from "@/utils/enum";
import { GrnFormData } from "./types";
import { INITIAL_GRN_FORM_DATA } from "./initialData";
import Step1VendorDetails from "./Step1VendorDetails";
import Step2SelectProduct from "./Step2SelectProduct";
import Step3SelectGrn from "./Step3SelectGrn";

const STEPS = ["Vendor & Document", "Select Product", "Select GRN"];

export default function NewGrnView() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<GrnFormData>(INITIAL_GRN_FORM_DATA);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: "success" | "info" | "error" }>({
    open: false,
    message: "",
    severity: "success",
  });

  const handleUpdateFormData = (updated: Partial<GrnFormData>) => {
    setFormData((prev) => ({ ...prev, ...updated }));
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSaveAndNext = () => {
    // Validate if at least 1 item is added or warn
    if (formData.items.length === 0) {
      setSnackbar({
        open: true,
        message: "GRN saved with 0 items. You can add items later or continue.",
        severity: "info",
      });
    } else {
      setSnackbar({
        open: true,
        message: `GRN created successfully with ${formData.items.length} items!`,
        severity: "success",
      });
    }

    // After brief delay, could reset or go to dashboard
    setTimeout(() => {
      // Reset or redirect
    }, 1500);
  };

  return (
    <Wrapper>
      <Box sx={{ maxWidth: 1300, mx: "auto", pb: 5 }}>
        {/* Subtle Stepper Indicator */}
        <Box sx={{ mb: 3, px: 1 }}>
          <Stepper activeStep={currentStep - 1} alternativeLabel>
            {STEPS.map((label, index) => (
              <Step key={label}>
                <StepLabel
                  slotProps={{
                    stepIcon: {
                      sx: {
                        "&.Mui-completed": { color: COLORS.primary },
                        "&.Mui-active": { color: COLORS.primary },
                      },
                    },
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      fontSize: "0.82rem",
                      fontWeight: currentStep === index + 1 ? 700 : 500,
                      color: currentStep === index + 1 ? COLORS.primary : COLORS.text_muted,
                    }}
                  >
                    {label}
                  </Box>
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>

        {/* Main Card Container */}
        <Card
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 3.5, md: 4 },
            borderRadius: "14px",
            backgroundColor: COLORS.white,
            border: `1px solid ${COLORS.sidebar_border}`,
            boxShadow: `0 2px 12px ${COLORS.sidebar_shadow}`,
          }}
        >
          {currentStep === 1 && (
            <Step1VendorDetails
              formData={formData}
              onUpdate={handleUpdateFormData}
              onNext={handleNext}
            />
          )}

          {currentStep === 2 && (
            <Step2SelectProduct
              formData={formData}
              onUpdate={handleUpdateFormData}
              onBack={handleBack}
              onNext={handleNext}
            />
          )}

          {currentStep === 3 && (
            <Step3SelectGrn
              formData={formData}
              onUpdate={handleUpdateFormData}
              onBack={handleBack}
              onSaveAndNext={handleSaveAndNext}
            />
          )}
        </Card>

        {/* Feedback Snackbar */}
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
