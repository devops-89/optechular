"use client";

import React from "react";
import {
  Box,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
} from "@mui/material";
import {
  AddRounded,
  ArrowBackRounded,
  ArrowForwardRounded,
} from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import { useModal } from "@/store/useModal";
import { GrnFormData, ProductType } from "./types";
import { PRODUCT_CATEGORIES } from "./initialData";
import GrnSummaryHeader from "./GrnSummaryHeader";
import GrnDetailsModal from "./GrnDetailsModal";

interface Step2SelectProductProps {
  formData: GrnFormData;
  onUpdate: (updated: Partial<GrnFormData>) => void;
  onBack: () => void;
  onNext: () => void;
}

export default function Step2SelectProduct({
  formData,
  onUpdate,
  onBack,
  onNext,
}: Step2SelectProductProps) {
  const { showModal } = useModal();

  const handleOpenGrnDetails = () => {
    showModal(<GrnDetailsModal formData={formData} />);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
      {/* Header bar: Step 2: Select Product and + GRN Details button */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: COLORS.text_primary,
            fontSize: "1.2rem",
            letterSpacing: "-0.01em",
          }}
        >
          Step 2: Select Product
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddRounded sx={{ fontSize: 18 }} />}
          onClick={handleOpenGrnDetails}
          sx={{
            backgroundColor: COLORS.primary,
            color: COLORS.white,
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.85rem",
            borderRadius: "8px",
            px: 2,
            py: 0.8,
            boxShadow: `0 2px 8px ${COLORS.primary_glow}`,
            "&:hover": {
              backgroundColor: COLORS.primary_hover,
            },
          }}
        >
          + GRN Details
        </Button>
      </Box>

      {/* Summary Row */}
      <GrnSummaryHeader formData={formData} />

      {/* Product Categories Radio Selection */}
      <Box sx={{ my: 3 }}>
        <RadioGroup
          row
          value={formData.productType}
          onChange={(e) => onUpdate({ productType: e.target.value as ProductType })}
          sx={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            columnGap: { xs: 2.5, md: 3.5 },
            rowGap: 1.5,
          }}
        >
          {PRODUCT_CATEGORIES.map((category) => (
            <FormControlLabel
              key={category}
              value={category}
              control={
                <Radio
                  size="small"
                  sx={{
                    color: COLORS.sidebar_border,
                    "&.Mui-checked": {
                      color: COLORS.primary,
                    },
                  }}
                />
              }
              label={
                <Typography
                  sx={{
                    fontSize: "0.875rem",
                    color:
                      formData.productType === category
                        ? COLORS.text_primary
                        : COLORS.text_secondary,
                    fontWeight: formData.productType === category ? 600 : 400,
                  }}
                >
                  {category}
                </Typography>
              }
            />
          ))}
        </RadioGroup>
      </Box>

      {/* Bottom Actions */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mt: 4,
          pt: 2.5,
          borderTop: `1px solid ${COLORS.sidebar_border_light}`,
        }}
      >
        <Button
          variant="outlined"
          onClick={onBack}
          startIcon={<ArrowBackRounded sx={{ fontSize: 18 }} />}
          sx={{
            borderColor: COLORS.sidebar_border,
            color: COLORS.text_secondary,
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.875rem",
            borderRadius: "8px",
            px: 3,
            py: 0.9,
            "&:hover": {
              borderColor: COLORS.primary,
              backgroundColor: COLORS.search_bg,
            },
          }}
        >
          Back
        </Button>

        <Button
          variant="contained"
          onClick={onNext}
          endIcon={<ArrowForwardRounded sx={{ fontSize: 18 }} />}
          sx={{
            backgroundColor: COLORS.primary,
            color: COLORS.white,
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.875rem",
            borderRadius: "8px",
            px: 3.5,
            py: 0.9,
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
