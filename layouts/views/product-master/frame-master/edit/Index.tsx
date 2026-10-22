"use client";

import React, { useState } from "react";
import Wrapper from "../../../../components/Wrapper";
import { Box, Card, Button, Snackbar, Alert } from "@mui/material";
import { CheckCircleRounded } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { useModal } from "@/store/useModal";
import { COLORS } from "@/utils/enum";
import { EditFrameFormData, FrameVariation } from "./types";
import EditFrameHeader from "./EditFrameHeader";
import EditFrameForm from "./EditFrameForm";
import EditFrameVariationsTable from "./EditFrameVariationsTable";
import { VariationModal } from "@/layouts/components/modals";

const INITIAL_VARIATIONS: FrameVariation[] = [
  {
    id: 1,
    sNo: 1,
    colourCode: "2900",
    size: "50",
    frameFrontColour: "BLACK",
    sku: "0AN7258U290050",
    barcode: "7895653515648",
    srp: "4690.00",
    buyingPriceLocation: "Noida120",
    buyingPrice: "2072.40",
    sellingPriceLocation: "Noida120",
    sellingPrice: "4690.00",
    status: true,
  },
];

const INITIAL_FORM_DATA: EditFrameFormData = {
  brand: "ARNETTE",
  modelNo: "0AN7258U",
  rimType: "Full Rim",
  rimShape: "ROUND/OVAL/PANTHOS",
  templeMaterial: "ACETATE",
  frontMaterial: "ACETATE",
  category: "Optical Frame",
  rxAble: true,
  clipOn: false,
  gender: "Male",
  hsnCode: "90031100",
  tax: "GST - 5%",
  captureSerialNo: "No",
  variations: INITIAL_VARIATIONS,
};

const EditFrameView = () => {
  const router = useRouter();
  const { showModal } = useModal();
  const [formData, setFormData] = useState<EditFrameFormData>(INITIAL_FORM_DATA);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleFormChange = (updated: Partial<EditFrameFormData>) => {
    setFormData((prev) => ({ ...prev, ...updated }));
  };

  const handleSaveVariation = (variationData: Partial<FrameVariation>) => {
    setFormData((prev) => {
      if (variationData.id) {
        // Edit existing variation
        const updated = prev.variations.map((v) =>
          v.id === variationData.id
            ? ({ ...v, ...variationData } as FrameVariation)
            : v
        );
        return { ...prev, variations: updated };
      } else {
        // Add new variation
        const newVariation: FrameVariation = {
          id: Date.now(),
          sNo: prev.variations.length + 1,
          colourCode: variationData.colourCode || "1000",
          size: variationData.size || "52",
          frameFrontColour: variationData.frameFrontColour || "BLACK",
          sku: variationData.sku || `0AN${Date.now().toString().slice(-6)}`,
          barcode: variationData.barcode || `${Math.floor(1000000000000 + Math.random() * 9000000000000)}`,
          srp: variationData.srp || "4990.00",
          buyingPriceLocation: variationData.buyingPriceLocation || "Noida120",
          buyingPrice: variationData.buyingPrice || "2150.00",
          sellingPriceLocation: variationData.sellingPriceLocation || "Noida120",
          sellingPrice: variationData.sellingPrice || "4990.00",
          status: variationData.status ?? true,
        };
        return { ...prev, variations: [...prev.variations, newVariation] };
      }
    });
  };

  const handleOpenAddVariation = () => {
    showModal(
      <VariationModal
        onSave={handleSaveVariation}
      />
    );
  };

  const handleOpenEditVariation = (variation: FrameVariation) => {
    showModal(
      <VariationModal
        item={variation}
        onSave={handleSaveVariation}
      />
    );
  };

  const handleDeleteVariation = (id: number) => {
    setFormData((prev) => {
      const updated = prev.variations
        .filter((v) => v.id !== id)
        .map((v, idx) => ({ ...v, sNo: idx + 1 }));
      return { ...prev, variations: updated };
    });
  };

  const handleToggleVariationStatus = (id: number) => {
    setFormData((prev) => ({
      ...prev,
      variations: prev.variations.map((v) =>
        v.id === id ? { ...v, status: !v.status } : v
      ),
    }));
  };

  const handleUpdate = () => {
    setSnackbarOpen(true);
    // Optionally redirect back after short delay:
    setTimeout(() => {
      router.push("/dashboard/product-master/frame-master");
    }, 1200);
  };

  return (
    <Wrapper>
      <Box sx={{ maxWidth: 1400, mx: "auto", pb: 5 }}>
        <Card
          elevation={0}
          sx={{
            p: { xs: 2.5, md: 4 },
            borderRadius: "14px",
            backgroundColor: COLORS.white,
            border: `1px solid ${COLORS.sidebar_border}`,
            boxShadow: `0 2px 12px ${COLORS.sidebar_shadow}`,
          }}
        >
          {/* Header with Title & Back Button */}
          <EditFrameHeader />

          {/* Form Fields Section */}
          <EditFrameForm formData={formData} onChange={handleFormChange} />

          {/* Variations Section */}
          <EditFrameVariationsTable
            variations={formData.variations}
            onAddVariation={handleOpenAddVariation}
            onEditVariation={handleOpenEditVariation}
            onDeleteVariation={handleDeleteVariation}
            onToggleStatus={handleToggleVariationStatus}
          />

          {/* Bottom Action Button */}
          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
            <Button
              variant="contained"
              onClick={handleUpdate}
              sx={{
                backgroundColor: COLORS.primary,
                color: COLORS.white,
                textTransform: "none",
                fontWeight: 600,
                fontSize: "0.875rem",
                borderRadius: "8px",
                px: 3,
                py: 1,
                boxShadow: `0 2px 10px ${COLORS.primary_glow}`,
                "&:hover": {
                  backgroundColor: COLORS.primary_hover,
                  boxShadow: `0 4px 14px ${COLORS.primary_glow}`,
                },
              }}
            >
              Update Frame Master
            </Button>
          </Box>
        </Card>

        {/* Feedback Snackbar */}
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={3000}
          onClose={() => setSnackbarOpen(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <Alert
            onClose={() => setSnackbarOpen(false)}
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
            Frame Master updated successfully!
          </Alert>
        </Snackbar>
      </Box>
    </Wrapper>
  );
};

export default EditFrameView;
