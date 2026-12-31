"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Wrapper from "@/layouts/components/Wrapper";
import {
  Box,
  Card,
  Typography,
  Button,
  Grid,
  TextField,
  MenuItem,
  Stepper,
  Step,
  StepLabel,
  Alert,
  Divider,
  IconButton,
  Chip,
  Tooltip,
} from "@mui/material";
import {
  ArrowBackRounded,
  ArrowForwardRounded,
  SaveRounded,
  EditOutlined,
  BoltRounded,
} from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import {
  FRAME_BRANDS,
  FRAME_CATEGORIES,
  FRAME_GENDERS,
  FRAME_GST_RATES,
  FRAME_MATERIALS,
  FRAME_SHAPES,
  FRAME_SUPPLIERS,
  FRAME_TYPES,
  FrameCategory,
  FrameGender,
  FrameMaterial,
  FrameRecord,
  FrameShape,
  FrameType,
  formatINR,
} from "./frameTypes";
import { useFrameStore } from "./useFrameStore";

interface FrameWizardFormProps {
  mode: "add" | "edit";
  existingFrame?: FrameRecord;
}

const STEPS = [
  "Basic Information",
  "Frame Specifications",
  "Pricing & Inventory",
  "Review & Save",
];

const ReviewRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "space-between",
      py: 0.75,
      borderBottom: `1px solid ${COLORS.table_row_border}`,
      gap: 2,
    }}
  >
    <Typography sx={{ fontSize: "0.81rem", color: COLORS.text_muted }}>
      {label}
    </Typography>
    <Typography
      sx={{
        fontSize: "0.82rem",
        fontWeight: 600,
        color: COLORS.text_primary,
        textAlign: "right",
      }}
    >
      {value || "—"}
    </Typography>
  </Box>
);

const FrameWizardForm = ({ mode, existingFrame }: FrameWizardFormProps) => {
  const router = useRouter();
  const { frames, addFrame, updateFrame } = useFrameStore();

  const [activeStep, setActiveStep] = useState(0);
  const [error, setError] = useState("");

  // Step 1: Basic Information
  const [name, setName] = useState(existingFrame?.name || "");
  const [sku, setSku] = useState(existingFrame?.sku || "");
  const [brand, setBrand] = useState(existingFrame?.brand || FRAME_BRANDS[0]);
  const [category, setCategory] = useState<FrameCategory>(
    existingFrame?.category || "Optical Frame"
  );
  const [modelNumber, setModelNumber] = useState(
    existingFrame?.modelNumber || ""
  );
  const [description, setDescription] = useState(
    existingFrame?.description || ""
  );

  // Step 2: Frame Specifications
  const [frameType, setFrameType] = useState<FrameType>(
    existingFrame?.frameType || "Full Rim"
  );
  const [material, setMaterial] = useState<FrameMaterial>(
    existingFrame?.material || "Acetate"
  );
  const [shape, setShape] = useState<FrameShape>(
    existingFrame?.shape || "Rectangle"
  );
  const [colour, setColour] = useState(existingFrame?.colour || "Black");
  const [gender, setGender] = useState<FrameGender>(
    existingFrame?.gender || "Unisex"
  );
  const [size, setSize] = useState(existingFrame?.size || "");
  const [lensWidth, setLensWidth] = useState(
    String(existingFrame?.lensWidth ?? 52)
  );
  const [bridgeWidth, setBridgeWidth] = useState(
    String(existingFrame?.bridgeWidth ?? 18)
  );
  const [templeLength, setTempleLength] = useState(
    String(existingFrame?.templeLength ?? 145)
  );

  // Step 3: Pricing & Inventory
  const [purchasePrice, setPurchasePrice] = useState(
    String(existingFrame?.purchasePrice ?? "")
  );
  const [sellingPrice, setSellingPrice] = useState(
    String(existingFrame?.sellingPrice ?? "")
  );
  const [mrp, setMrp] = useState(String(existingFrame?.mrp ?? ""));
  const [wholesalePrice, setWholesalePrice] = useState(
    String(existingFrame?.wholesalePrice ?? "")
  );
  const [gstRate, setGstRate] = useState<number>(existingFrame?.gstRate ?? 12);
  const [openingStock, setOpeningStock] = useState(
    String(existingFrame?.openingStock ?? 0)
  );
  const [minimumStock, setMinimumStock] = useState(
    String(existingFrame?.minimumStock ?? 5)
  );
  const [supplier, setSupplier] = useState(
    existingFrame?.supplier || FRAME_SUPPLIERS[0]
  );
  const [warehouseLocation, setWarehouseLocation] = useState(
    existingFrame?.warehouseLocation || "Mumbai Main Warehouse"
  );

  const computedSize = useMemo(() => {
    if (size.trim()) return size.trim();
    return `${lensWidth || 0}-${bridgeWidth || 0}-${templeLength || 0}`;
  }, [size, lensWidth, bridgeWidth, templeLength]);

  const handleGenerateSku = () => {
    const b = (brand || "FRM").replace(/[^a-zA-Z0-9]/g, "").slice(0, 3).toUpperCase();
    const m = (modelNumber || name || "MOD").replace(/[^a-zA-Z0-9]/g, "").slice(0, 4).toUpperCase();
    const suffix = Math.floor(10 + Math.random() * 89);
    setSku(`${b}-${m}-${suffix}`);
  };

  const validateStep = (step: number): boolean => {
    setError("");
    if (step === 0) {
      if (!name.trim()) {
        setError("Frame Name is required.");
        return false;
      }
      if (!sku.trim()) {
        setError("SKU / Product Code is required.");
        return false;
      }
      const duplicate = frames.some(
        (f) =>
          f.sku.toLowerCase() === sku.trim().toLowerCase() &&
          f.id !== existingFrame?.id
      );
      if (duplicate) {
        setError(`SKU "${sku.trim()}" already exists. Please use a unique SKU.`);
        return false;
      }
      if (!brand.trim()) {
        setError("Brand is required.");
        return false;
      }
      if (!category) {
        setError("Frame Category is required.");
        return false;
      }
    }
    if (step === 2) {
      if (purchasePrice === "" || Number(purchasePrice) < 0) {
        setError("Please enter a valid Purchase Price.");
        return false;
      }
      if (sellingPrice === "" || Number(sellingPrice) <= 0) {
        setError("Please enter a valid Selling Price greater than 0.");
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateStep(activeStep)) return;
    setActiveStep((prev) => Math.min(STEPS.length - 1, prev + 1));
  };

  const handleBack = () => {
    setError("");
    setActiveStep((prev) => Math.max(0, prev - 1));
  };

  const handleSave = () => {
    if (!validateStep(0)) {
      setActiveStep(0);
      return;
    }
    if (!validateStep(2)) {
      setActiveStep(2);
      return;
    }

    const payload = {
      name: name.trim(),
      sku: sku.trim(),
      brand,
      category,
      modelNumber: modelNumber.trim(),
      description: description.trim(),
      status: existingFrame?.status ?? true,
      frameType,
      material,
      shape,
      colour: colour.trim() || "Black",
      gender,
      size: computedSize,
      lensWidth: Number(lensWidth) || 0,
      bridgeWidth: Number(bridgeWidth) || 0,
      templeLength: Number(templeLength) || 0,
      purchasePrice: Number(purchasePrice) || 0,
      sellingPrice: Number(sellingPrice) || 0,
      mrp: Number(mrp) || 0,
      wholesalePrice: Number(wholesalePrice) || 0,
      gstRate,
      openingStock: Math.max(0, Number(openingStock) || 0),
      minimumStock: Math.max(0, Number(minimumStock) || 0),
      supplier,
      warehouseLocation: warehouseLocation.trim() || "Main Warehouse",
    };

    if (mode === "edit" && existingFrame) {
      updateFrame(existingFrame.id, payload);
      router.push(`/dashboard/product-master/frame-master/view?id=${existingFrame.id}`);
    } else {
      const created = addFrame(payload);
      router.push(`/dashboard/product-master/frame-master/view?id=${created.id}`);
    }
  };

  return (
    <Wrapper>
      <Box sx={{ maxWidth: 1100, mx: "auto", pb: 5 }}>
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 2,
            mb: 2.5,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <IconButton
              onClick={() => router.push("/dashboard/product-master/frame-master")}
              sx={{
                border: `1px solid ${COLORS.sidebar_border}`,
                backgroundColor: COLORS.white,
                borderRadius: "10px",
              }}
            >
              <ArrowBackRounded fontSize="small" />
            </IconButton>
            <Box>
              <Typography sx={{ fontSize: "0.72rem", color: COLORS.text_muted }}>
                Product Master / Frame Master / {mode === "edit" ? "Edit" : "Add Frame"}
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 700, color: COLORS.text_primary }}>
                {mode === "edit" ? "Edit Frame" : "Add New Frame"}
              </Typography>
            </Box>
          </Box>
          <Chip
            label={`Step ${activeStep + 1} of ${STEPS.length}`}
            size="small"
            sx={{
              fontWeight: 600,
              backgroundColor: COLORS.active_bg,
              color: COLORS.primary,
              border: `1px solid ${COLORS.active_border}`,
            }}
          />
        </Box>

        {/* Stepper */}
        <Card
          elevation={0}
          sx={{
            p: { xs: 2, md: 2.75 },
            borderRadius: "14px",
            backgroundColor: COLORS.white,
            border: `1px solid ${COLORS.sidebar_border}`,
            mb: 3,
          }}
        >
          <Stepper activeStep={activeStep} alternativeLabel>
            {STEPS.map((label, idx) => (
              <Step
                key={label}
                completed={idx < activeStep}
                sx={{ cursor: "pointer" }}
                onClick={() => {
                  if (idx <= activeStep || validateStep(activeStep)) {
                    setActiveStep(idx);
                  }
                }}
              >
                <StepLabel
                  sx={{
                    "& .MuiStepLabel-label": {
                      fontSize: "0.8rem",
                      fontWeight: idx === activeStep ? 700 : 500,
                    },
                  }}
                >
                  {label}
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        </Card>

        {error && (
          <Alert severity="error" onClose={() => setError("")} sx={{ mb: 2.5, borderRadius: "12px" }}>
            {error}
          </Alert>
        )}

        {/* Active Step Card */}
        <Card
          elevation={0}
          sx={{
            p: { xs: 2.5, md: 3.5 },
            borderRadius: "16px",
            backgroundColor: COLORS.white,
            border: `1px solid ${COLORS.sidebar_border}`,
            boxShadow: `0 2px 12px ${COLORS.sidebar_shadow}`,
          }}
        >
          {/* STEP 1: BASIC INFORMATION */}
          {activeStep === 0 && (
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                Step 1: Basic Information
              </Typography>
              <Typography sx={{ fontSize: "0.84rem", color: COLORS.text_muted, mb: 3 }}>
                Enter the primary identity details for this frame model.
              </Typography>
              <Grid container spacing={2.25}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    required
                    fullWidth
                    size="small"
                    label="Frame Name"
                    placeholder="e.g. Ray-Ban Classic Wayfarer"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Box sx={{ display: "flex", gap: 0.75 }}>
                    <TextField
                      required
                      fullWidth
                      size="small"
                      label="SKU / Product Code"
                      placeholder="Unique frame SKU"
                      value={sku}
                      onChange={(e) => setSku(e.target.value)}
                    />
                    <Tooltip title="Auto-generate SKU" arrow>
                      <IconButton
                        onClick={handleGenerateSku}
                        sx={{
                          border: `1px solid ${COLORS.sidebar_border}`,
                          borderRadius: "8px",
                          color: COLORS.primary,
                        }}
                      >
                        <BoltRounded sx={{ fontSize: 19 }} />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    required
                    select
                    fullWidth
                    size="small"
                    label="Brand"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                  >
                    {FRAME_BRANDS.map((b) => (
                      <MenuItem key={b} value={b}>
                        {b}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    required
                    select
                    fullWidth
                    size="small"
                    label="Frame Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as FrameCategory)}
                  >
                    {FRAME_CATEGORIES.map((c) => (
                      <MenuItem key={c} value={c}>
                        {c}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Model Number"
                    placeholder="e.g. RB2140"
                    value={modelNumber}
                    onChange={(e) => setModelNumber(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    size="small"
                    multiline
                    rows={3}
                    label="Description (optional)"
                    placeholder="Brief notes about design, fit, or key features..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </Grid>
              </Grid>
            </Box>
          )}

          {/* STEP 2: FRAME SPECIFICATIONS */}
          {activeStep === 1 && (
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                Step 2: Frame Specifications
              </Typography>
              <Typography sx={{ fontSize: "0.84rem", color: COLORS.text_muted, mb: 3 }}>
                Configure frame construction, material, shape, and physical measurements.
              </Typography>
              <Grid container spacing={2.25}>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    label="Frame Type"
                    value={frameType}
                    onChange={(e) => setFrameType(e.target.value as FrameType)}
                  >
                    {FRAME_TYPES.map((t) => (
                      <MenuItem key={t} value={t}>
                        {t}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    label="Frame Material"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value as FrameMaterial)}
                  >
                    {FRAME_MATERIALS.map((m) => (
                      <MenuItem key={m} value={m}>
                        {m}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    label="Frame Shape"
                    value={shape}
                    onChange={(e) => setShape(e.target.value as FrameShape)}
                  >
                    {FRAME_SHAPES.map((s) => (
                      <MenuItem key={s} value={s}>
                        {s}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Frame Colour"
                    placeholder="e.g. Shiny Black"
                    value={colour}
                    onChange={(e) => setColour(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    label="Gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value as FrameGender)}
                  >
                    {FRAME_GENDERS.map((g) => (
                      <MenuItem key={g} value={g}>
                        {g}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Frame Size"
                    placeholder={`Auto: ${computedSize}`}
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    helperText="Leave blank to auto-format from dimensions"
                  />
                </Grid>
                <Grid size={{ xs: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    type="number"
                    label="Lens Width (mm)"
                    value={lensWidth}
                    onChange={(e) => setLensWidth(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    type="number"
                    label="Bridge Width (mm)"
                    value={bridgeWidth}
                    onChange={(e) => setBridgeWidth(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    type="number"
                    label="Temple Length (mm)"
                    value={templeLength}
                    onChange={(e) => setTempleLength(e.target.value)}
                  />
                </Grid>
              </Grid>
            </Box>
          )}

          {/* STEP 3: PRICING & INVENTORY */}
          {activeStep === 2 && (
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                Step 3: Pricing &amp; Inventory
              </Typography>
              <Typography sx={{ fontSize: "0.84rem", color: COLORS.text_muted, mb: 3 }}>
                Set pricing tiers and opening stock to automatically initialize inventory records.
              </Typography>

              <Typography sx={{ fontSize: "0.8rem", fontWeight: 700, color: COLORS.primary, textTransform: "uppercase", letterSpacing: "0.05em", mb: 1.5 }}>
                Pricing Details
              </Typography>
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid size={{ xs: 6, sm: 4 }}>
                  <TextField
                    required
                    fullWidth
                    size="small"
                    type="number"
                    label="Purchase Price (₹)"
                    value={purchasePrice}
                    onChange={(e) => setPurchasePrice(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 6, sm: 4 }}>
                  <TextField
                    required
                    fullWidth
                    size="small"
                    type="number"
                    label="Selling Price (₹)"
                    value={sellingPrice}
                    onChange={(e) => setSellingPrice(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 6, sm: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    type="number"
                    label="MRP (₹)"
                    value={mrp}
                    onChange={(e) => setMrp(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 6, sm: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    type="number"
                    label="Wholesale Price (₹)"
                    value={wholesalePrice}
                    onChange={(e) => setWholesalePrice(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 6, sm: 4 }}>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    label="GST Rate (%)"
                    value={gstRate}
                    onChange={(e) => setGstRate(Number(e.target.value))}
                  >
                    {FRAME_GST_RATES.map((rate) => (
                      <MenuItem key={rate} value={rate}>
                        {rate}%
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
              </Grid>

              <Divider sx={{ my: 2.5 }} />

              <Typography sx={{ fontSize: "0.8rem", fontWeight: 700, color: COLORS.primary, textTransform: "uppercase", letterSpacing: "0.05em", mb: 1.5 }}>
                Inventory Setup
              </Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 6, sm: 3 }}>
                  <TextField
                    fullWidth
                    size="small"
                    type="number"
                    label="Opening Stock"
                    disabled={mode === "edit"}
                    helperText={mode === "edit" ? "Managed via variants" : "Auto-creates inventory record"}
                    value={openingStock}
                    onChange={(e) => setOpeningStock(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 6, sm: 3 }}>
                  <TextField
                    fullWidth
                    size="small"
                    type="number"
                    label="Minimum Stock"
                    value={minimumStock}
                    onChange={(e) => setMinimumStock(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 3 }}>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    label="Supplier"
                    value={supplier}
                    onChange={(e) => setSupplier(e.target.value)}
                  >
                    {FRAME_SUPPLIERS.map((s) => (
                      <MenuItem key={s} value={s}>
                        {s}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 3 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Warehouse / Store Location"
                    value={warehouseLocation}
                    onChange={(e) => setWarehouseLocation(e.target.value)}
                  />
                </Grid>
              </Grid>
            </Box>
          )}

          {/* STEP 4: REVIEW & SAVE */}
          {activeStep === 3 && (
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                Step 4: Review &amp; Save
              </Typography>
              <Typography sx={{ fontSize: "0.84rem", color: COLORS.text_muted, mb: 3 }}>
                Confirm all entered information below before saving the frame. You can add variants right after saving.
              </Typography>

              <Grid container spacing={2.5}>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Box sx={{ p: 2, borderRadius: "12px", backgroundColor: COLORS.search_bg, border: `1px solid ${COLORS.sidebar_border}`, height: "100%" }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                      <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: COLORS.primary }}>Basic Info</Typography>
                      <Button size="small" startIcon={<EditOutlined sx={{ fontSize: 14 }} />} onClick={() => setActiveStep(0)} sx={{ textTransform: "none", p: 0 }}>Edit</Button>
                    </Box>
                    <ReviewRow label="Frame Name" value={name} />
                    <ReviewRow label="SKU" value={sku} />
                    <ReviewRow label="Brand" value={brand} />
                    <ReviewRow label="Category" value={category} />
                    <ReviewRow label="Model No." value={modelNumber} />
                    {description && (
                      <Typography sx={{ fontSize: "0.78rem", color: COLORS.text_secondary, mt: 1 }}>
                        {description}
                      </Typography>
                    )}
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                  <Box sx={{ p: 2, borderRadius: "12px", backgroundColor: COLORS.search_bg, border: `1px solid ${COLORS.sidebar_border}`, height: "100%" }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                      <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: COLORS.primary }}>Specifications</Typography>
                      <Button size="small" startIcon={<EditOutlined sx={{ fontSize: 14 }} />} onClick={() => setActiveStep(1)} sx={{ textTransform: "none", p: 0 }}>Edit</Button>
                    </Box>
                    <ReviewRow label="Type" value={frameType} />
                    <ReviewRow label="Material" value={material} />
                    <ReviewRow label="Shape" value={shape} />
                    <ReviewRow label="Colour" value={colour} />
                    <ReviewRow label="Gender" value={gender} />
                    <ReviewRow label="Size" value={computedSize} />
                    <ReviewRow label="Dimensions" value={`${lensWidth} / ${bridgeWidth} / ${templeLength} mm`} />
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                  <Box sx={{ p: 2, borderRadius: "12px", backgroundColor: COLORS.search_bg, border: `1px solid ${COLORS.sidebar_border}`, height: "100%" }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                      <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: COLORS.primary }}>Pricing &amp; Inventory</Typography>
                      <Button size="small" startIcon={<EditOutlined sx={{ fontSize: 14 }} />} onClick={() => setActiveStep(2)} sx={{ textTransform: "none", p: 0 }}>Edit</Button>
                    </Box>
                    <ReviewRow label="Purchase Price" value={formatINR(Number(purchasePrice))} />
                    <ReviewRow label="Selling Price" value={formatINR(Number(sellingPrice))} />
                    <ReviewRow label="MRP" value={formatINR(Number(mrp))} />
                    <ReviewRow label="Wholesale" value={formatINR(Number(wholesalePrice))} />
                    <ReviewRow label="GST Rate" value={`${gstRate}%`} />
                    <ReviewRow label="Opening Stock" value={`${openingStock || 0} pcs`} />
                    <ReviewRow label="Min Stock" value={`${minimumStock || 0} pcs`} />
                    <ReviewRow label="Supplier" value={supplier} />
                    <ReviewRow label="Warehouse" value={warehouseLocation} />
                  </Box>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Footer Navigation */}
          <Divider sx={{ my: 3 }} />
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1.5 }}>
            <Button
              variant="outlined"
              disabled={activeStep === 0}
              startIcon={<ArrowBackRounded />}
              onClick={handleBack}
              sx={{ textTransform: "none", borderRadius: "10px" }}
            >
              Previous
            </Button>

            <Box sx={{ display: "flex", gap: 1.25 }}>
              <Button
                onClick={() => router.push("/dashboard/product-master/frame-master")}
                sx={{ textTransform: "none", color: COLORS.text_secondary }}
              >
                Cancel
              </Button>
              {activeStep < STEPS.length - 1 ? (
                <Button
                  variant="contained"
                  endIcon={<ArrowForwardRounded />}
                  onClick={handleNext}
                  sx={{
                    textTransform: "none",
                    fontWeight: 600,
                    backgroundColor: COLORS.primary,
                    "&:hover": { backgroundColor: COLORS.primary_hover },
                    borderRadius: "10px",
                    px: 3,
                  }}
                >
                  Next Step
                </Button>
              ) : (
                <Button
                  variant="contained"
                  startIcon={<SaveRounded />}
                  onClick={handleSave}
                  sx={{
                    textTransform: "none",
                    fontWeight: 600,
                    backgroundColor: COLORS.primary,
                    "&:hover": { backgroundColor: COLORS.primary_hover },
                    borderRadius: "10px",
                    px: 3,
                  }}
                >
                  {mode === "edit" ? "Update Frame" : "Save Frame"}
                </Button>
              )}
            </Box>
          </Box>
        </Card>
      </Box>
    </Wrapper>
  );
};

export default FrameWizardForm;
