"use client";

import React, { useState } from "react";
import Wrapper from "../../../../components/Wrapper";
import { Box, Card, Button, Snackbar, Alert } from "@mui/material";
import { CheckCircleRounded, AddRounded } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { useModal } from "@/store/useModal";
import { COLORS } from "@/utils/enum";
import { EditFrameFormData, FrameVariation } from "../edit/types";
import AddFrameHeader from "./AddFrameHeader";
import EditFrameForm from "../edit/EditFrameForm";
import EditFrameVariationsTable from "../edit/EditFrameVariationsTable";
import { VariationModal } from "@/layouts/components/modals";

const INITIAL_ADD_FORM_DATA: EditFrameFormData = {
  brand: "ARNETTE",
  modelNo: "",
  rimType: "Full Rim",
  rimShape: "ROUND/OVAL/PANTHOS",
  templeMaterial: "ACETATE",
  frontMaterial: "ACETATE",
  category: "Optical Frame",
  rxAble: true,
  clipOn: false,
  gender: "Male",
  hsnCode: "",
  tax: "GST - 5%",
  captureSerialNo: "No",
  variations: [],
};

const AddFrameView = () => {
  const router = useRouter();
  const { showModal } = useModal();
  const [formData, setFormData] = useState<EditFrameFormData>(INITIAL_ADD_FORM_DATA);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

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
          dbl: variationData.dbl,
          templeLength: variationData.templeLength,
          launchSeason: variationData.launchSeason,
          photochromatic: variationData.photochromatic,
          polarised: variationData.polarised,
          lensColor: variationData.lensColor,
          frameFrontColour: variationData.frameFrontColour || "BLACK",
          templeColor: variationData.templeColor,
          sku: variationData.sku || `0AN${Date.now().toString().slice(-6)}`,
          barcode: variationData.barcode || `${Math.floor(1000000000000 + Math.random() * 9000000000000)}`,
          srp: variationData.srp || "4990.00",
          buyingPriceLocation: variationData.buyingPriceLocation || "Noida120",
          buyingPrice: variationData.buyingPrice || "2150.00",
          sellingPriceLocation: variationData.sellingPriceLocation || "Noida120",
          sellingPrice: variationData.sellingPrice || "4990.00",
          images: variationData.images,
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

  const handleCreate = () => {
    if (!formData.brand.trim()) {
      setErrorMessage("Please select a brand.");
      return;
    }
    if (!formData.modelNo.trim()) {
      setErrorMessage("Please enter a model number.");
      return;
    }
    if (!formData.hsnCode.trim()) {
      setErrorMessage("Please enter an HSN code.");
      return;
    }

    setErrorMessage("");
    setSnackbarOpen(true);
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
          <AddFrameHeader />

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
              startIcon={<AddRounded sx={{ fontSize: 18 }} />}
              onClick={handleCreate}
              sx={{
                backgroundColor: COLORS.primary,
                color: COLORS.white,
                textTransform: "none",
                fontWeight: 600,
                fontSize: "0.875rem",
                borderRadius: "8px",
                px: 3.5,
                py: 1,
                boxShadow: `0 2px 10px ${COLORS.primary_glow}`,
                "&:hover": {
                  backgroundColor: COLORS.primary_hover,
                  boxShadow: `0 4px 14px ${COLORS.primary_glow}`,
                },
              }}
            >
              Create Frame Master
            </Button>
          </Box>
        </Card>

        {/* Success Snackbar */}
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
            Frame Master created successfully!
          </Alert>
        </Snackbar>

        {/* Validation Error Snackbar */}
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
};

export default AddFrameView;
