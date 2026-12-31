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
  Switch,
  FormControlLabel,
  Chip,
  Alert,
  Divider,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
  Tooltip,
  Stepper,
  Step,
  StepLabel,
} from "@mui/material";
import {
  ArrowBackRounded,
  ArrowForwardRounded,
  SaveRounded,
  AddRounded,
  CloudUploadOutlined,
  DeleteOutlineRounded,
  DescriptionOutlined,
  CheckCircleRounded,
  StarRounded,
  BoltRounded,
} from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import {
  GST_RATES,
  LENS_CATEGORIES,
  LENS_COATINGS,
  LENS_DESIGNS,
  LENS_INDICES,
  LENS_MATERIALS,
  LENS_TYPES,
  Lens,
  LensCategory,
  LensCoating,
  LensDesign,
  LensIndex,
  LensMaterial,
  LensStatus,
  LensType,
  POWER_STEPS,
  PowerStep,
  ProductDocument,
  ProductImage,
  deriveStockStatus,
  formatCurrency,
  formatPower,
} from "./types";
import { useLensStore } from "./useLensStore";

interface LensFormViewProps {
  mode: "add" | "edit";
  existingLens?: Lens;
}

const DEFAULT_IMG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
    <rect width="160" height="160" rx="22" fill="#f0f9ff"/>
    <circle cx="80" cy="70" r="40" fill="none" stroke="#0284c7" stroke-width="5" opacity="0.85"/>
    <circle cx="80" cy="70" r="26" fill="#bae6fd" opacity="0.5"/>
    <path d="M62 58 Q74 44 92 52" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
    <text x="80" y="136" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#0f172a" text-anchor="middle">LENS PREVIEW</text>
  </svg>`
)}`;

const STEP_LABELS = [
  "Basic Info",
  "Specifications",
  "Power Range",
  "Coatings",
  "Pricing",
  "Inventory",
  "Media & Review",
];

function countSteps(min: number, max: number, step: number): number {
  if (step <= 0 || max < min) return 0;
  return Math.floor((max - min) / step + 1e-6) + 1;
}

const LensFormView = ({ mode, existingLens }: LensFormViewProps) => {
  const router = useRouter();
  const { lenses, brands, suppliers, addLens, updateLens, addBrand } =
    useLensStore();

  const [activeStep, setActiveStep] = useState(0);
  const [error, setError] = useState("");

  // Step 0: Basic Information
  const [name, setName] = useState(existingLens?.name || "");
  const [sku, setSku] = useState(existingLens?.sku || "");
  const [barcode, setBarcode] = useState(existingLens?.barcode || "");
  const [brandId, setBrandId] = useState(
    existingLens?.brandId || brands[0]?.id || ""
  );
  const [category, setCategory] = useState<LensCategory>(
    existingLens?.category || "Prescription Lens"
  );
  const [lensType, setLensType] = useState<LensType>(
    existingLens?.lensType || "Single Vision"
  );
  const [modelSeries, setModelSeries] = useState(
    existingLens?.modelSeries || ""
  );
  const [description, setDescription] = useState(
    existingLens?.description || ""
  );
  const [status, setStatus] = useState<LensStatus>(
    existingLens?.status || "Active"
  );

  // Inline Add Brand
  const [brandDialogOpen, setBrandDialogOpen] = useState(false);
  const [newBrandName, setNewBrandName] = useState("");

  // Step 1: Technical Specifications
  const [material, setMaterial] = useState<LensMaterial>(
    existingLens?.material || "Plastic"
  );
  const [index, setIndex] = useState<LensIndex>(existingLens?.index || "1.56");
  const [design, setDesign] = useState<LensDesign>(
    existingLens?.design || "Aspherical"
  );
  const [colour, setColour] = useState(existingLens?.colour || "Clear");
  const [diameter, setDiameter] = useState<string>(
    String(existingLens?.diameter ?? 70)
  );
  const [baseCurve, setBaseCurve] = useState<string>(
    String(existingLens?.baseCurve ?? 4.0)
  );
  const [uvProtection, setUvProtection] = useState(
    existingLens?.uvProtection || "UV400"
  );
  const [manufacturer, setManufacturer] = useState(
    existingLens?.manufacturer || ""
  );
  const [countryOfOrigin, setCountryOfOrigin] = useState(
    existingLens?.countryOfOrigin || ""
  );

  // Step 2: Power Configuration
  const [sphMin, setSphMin] = useState(
    String(existingLens?.powerConfig.sphMin ?? -8.0)
  );
  const [sphMax, setSphMax] = useState(
    String(existingLens?.powerConfig.sphMax ?? 6.0)
  );
  const [sphStep, setSphStep] = useState<PowerStep>(
    existingLens?.powerConfig.sphStep ?? 0.25
  );
  const [cylMin, setCylMin] = useState(
    String(existingLens?.powerConfig.cylMin ?? -4.0)
  );
  const [cylMax, setCylMax] = useState(
    String(existingLens?.powerConfig.cylMax ?? 0.0)
  );
  const [cylStep, setCylStep] = useState<PowerStep>(
    existingLens?.powerConfig.cylStep ?? 0.25
  );
  const [addMin, setAddMin] = useState(
    String(existingLens?.powerConfig.addMin ?? 0.0)
  );
  const [addMax, setAddMax] = useState(
    String(existingLens?.powerConfig.addMax ?? 0.0)
  );
  const [addStep, setAddStep] = useState<PowerStep>(
    existingLens?.powerConfig.addStep ?? 0.25
  );
  const [axisSupport, setAxisSupport] = useState(
    existingLens?.powerConfig.axisSupport ?? true
  );
  const [prismSupport, setPrismSupport] = useState(
    existingLens?.powerConfig.prismSupport ?? false
  );

  // Step 3: Coatings
  const [coatings, setCoatings] = useState<LensCoating[]>(
    existingLens?.coatings || ["Anti-Reflection", "UV Protection"]
  );

  // Step 4: Pricing
  const [purchasePrice, setPurchasePrice] = useState(
    String(existingLens?.pricing.purchasePrice ?? 0)
  );
  const [sellingPrice, setSellingPrice] = useState(
    String(existingLens?.pricing.sellingPrice ?? 0)
  );
  const [wholesalePrice, setWholesalePrice] = useState(
    String(existingLens?.pricing.wholesalePrice ?? 0)
  );
  const [mrp, setMrp] = useState(String(existingLens?.pricing.mrp ?? 0));
  const [gstRate, setGstRate] = useState<number>(
    existingLens?.pricing.gstRate ?? 12
  );
  const [discount, setDiscount] = useState(
    String(existingLens?.pricing.discount ?? 0)
  );
  const [additionalCharges, setAdditionalCharges] = useState(
    String(existingLens?.pricing.additionalCharges ?? 0)
  );

  // Step 5: Inventory
  const [openingStock, setOpeningStock] = useState(
    String(existingLens?.inventory.openingStock ?? 0)
  );
  const [minimumStockLevel, setMinimumStockLevel] = useState(
    String(existingLens?.inventory.minimumStockLevel ?? 10)
  );
  const [reorderLevel, setReorderLevel] = useState(
    String(existingLens?.inventory.reorderLevel ?? 15)
  );
  const [warehouseLocation, setWarehouseLocation] = useState(
    existingLens?.inventory.warehouseLocation || "Main Warehouse"
  );
  const [supplierId, setSupplierId] = useState(
    existingLens?.inventory.supplierId || suppliers[0]?.id || ""
  );
  const [batchNumber, setBatchNumber] = useState(
    existingLens?.inventory.batchNumber || ""
  );
  const [stockUnit, setStockUnit] = useState<"Pair" | "Box" | "Piece">(
    existingLens?.inventory.stockUnit || "Pair"
  );
  const [trackByVariant, setTrackByVariant] = useState(
    existingLens?.inventory.trackByVariant ?? false
  );

  // Step 6: Media & Documents
  const [images, setImages] = useState<ProductImage[]>(
    existingLens?.images || []
  );
  const [documents, setDocuments] = useState<ProductDocument[]>(
    existingLens?.documents || []
  );

  const selectedBrand = brands.find((b) => b.id === brandId);
  const selectedSupplier = suppliers.find((s) => s.id === supplierId);
  const primaryImage =
    images.find((i) => i.isPrimary)?.url ||
    images[0]?.url ||
    existingLens?.imageUrl ||
    DEFAULT_IMG;

  const powerStats = useMemo(() => {
    const sphCount = countSteps(Number(sphMin), Number(sphMax), sphStep);
    const cylCount = countSteps(Number(cylMin), Number(cylMax), cylStep);
    const addCount =
      Number(addMax) > Number(addMin)
        ? countSteps(Number(addMin), Number(addMax), addStep)
        : 1;
    return {
      sphCount,
      cylCount,
      addCount,
      totalPossible: sphCount * cylCount * addCount,
    };
  }, [sphMin, sphMax, sphStep, cylMin, cylMax, cylStep, addMin, addMax, addStep]);

  const pricingSummary = useMemo(() => {
    const purchase = Number(purchasePrice) || 0;
    const selling = Number(sellingPrice) || 0;
    const discPct = Math.max(0, Math.min(100, Number(discount) || 0));
    const charges = Number(additionalCharges) || 0;
    const discountAmt = (selling * discPct) / 100;
    const taxable = Math.max(0, selling - discountAmt + charges);
    const gstAmt = (taxable * gstRate) / 100;
    const netTotal = taxable + gstAmt;
    const margin = taxable - purchase;
    const marginPct = purchase > 0 ? (margin / purchase) * 100 : 0;
    return { discountAmt, taxable, gstAmt, netTotal, margin, marginPct };
  }, [purchasePrice, sellingPrice, discount, additionalCharges, gstRate]);

  const stockPreviewValue =
    mode === "edit" && existingLens
      ? existingLens.inventory.availableStock
      : Number(openingStock) || 0;
  const stockPreviewStatus = deriveStockStatus(
    stockPreviewValue,
    Number(minimumStockLevel) || 0
  );

  const handleGenerateSku = () => {
    const bPrefix = (selectedBrand?.name || "LNS")
      .replace(/[^a-zA-Z0-9]/g, "")
      .slice(0, 3)
      .toUpperCase();
    const nPrefix = (name || "MODEL")
      .replace(/[^a-zA-Z0-9]/g, "")
      .slice(0, 3)
      .toUpperCase();
    const idxPart = index.replace(".", "");
    const suffix = Math.floor(10 + Math.random() * 89);
    setSku(`${bPrefix}-${nPrefix}-${idxPart}-${suffix}`);
  };

  const toggleCoating = (coating: LensCoating) => {
    setCoatings((prev) =>
      prev.includes(coating)
        ? prev.filter((c) => c !== coating)
        : [...prev, coating]
    );
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const added: ProductImage[] = files.map((file, i) => ({
      id: `img-${Date.now()}-${i}`,
      url: URL.createObjectURL(file),
      name: file.name,
      isPrimary: images.length === 0 && i === 0,
    }));
    setImages((prev) => [...prev, ...added]);
    e.target.value = "";
  };

  const setAsPrimaryImage = (id: string) => {
    setImages((prev) => prev.map((img) => ({ ...img, isPrimary: img.id === id })));
  };

  const handleDocumentUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    docType: "Technical Specification" | "Warranty"
  ) => {
    const files = Array.from(e.target.files || []);
    const today = new Date().toISOString().split("T")[0];
    const added: ProductDocument[] = files.map((file, i) => ({
      id: `doc-${Date.now()}-${i}`,
      name: file.name,
      type: docType,
      size:
        file.size > 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
          : `${Math.max(1, Math.round(file.size / 1024))} KB`,
      uploadedAt: today,
      url: URL.createObjectURL(file),
    }));
    setDocuments((prev) => [...prev, ...added]);
    e.target.value = "";
  };

  const handleAddBrand = () => {
    if (!newBrandName.trim()) return;
    const created = addBrand(newBrandName.trim());
    setBrandId(created.id);
    setNewBrandName("");
    setBrandDialogOpen(false);
  };

  const validateStep = (step: number): boolean => {
    setError("");
    if (step === 0) {
      if (!name.trim()) {
        setError("Lens Name is required before continuing.");
        return false;
      }
      if (!sku.trim()) {
        setError("SKU / Product Code is required before continuing.");
        return false;
      }
      const duplicateSku = lenses.some(
        (l) =>
          l.sku.toLowerCase() === sku.trim().toLowerCase() &&
          l.id !== existingLens?.id
      );
      if (duplicateSku) {
        setError(`SKU "${sku.trim()}" is already in use. Please enter a unique SKU.`);
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateStep(activeStep)) return;
    setActiveStep((prev) => Math.min(STEP_LABELS.length - 1, prev + 1));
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

    const openQty = Math.max(0, Number(openingStock) || 0);
    const payload = {
      name: name.trim(),
      sku: sku.trim(),
      barcode: barcode.trim(),
      brandId,
      brandName: selectedBrand?.name || "Unbranded",
      category,
      lensType,
      modelSeries: modelSeries.trim(),
      description: description.trim(),
      imageUrl: primaryImage,
      status,
      material,
      index,
      design,
      colour: colour.trim() || "Clear",
      diameter: Number(diameter) || 70,
      baseCurve: Number(baseCurve) || 4.0,
      uvProtection: uvProtection.trim(),
      manufacturer: manufacturer.trim(),
      countryOfOrigin: countryOfOrigin.trim(),
      powerConfig: {
        sphMin: Number(sphMin) || 0,
        sphMax: Number(sphMax) || 0,
        sphStep,
        cylMin: Number(cylMin) || 0,
        cylMax: Number(cylMax) || 0,
        cylStep,
        addMin: Number(addMin) || 0,
        addMax: Number(addMax) || 0,
        addStep,
        axisSupport,
        prismSupport,
      },
      coatings,
      pricing: {
        purchasePrice: Number(purchasePrice) || 0,
        sellingPrice: Number(sellingPrice) || 0,
        wholesalePrice: Number(wholesalePrice) || 0,
        mrp: Number(mrp) || 0,
        gstRate,
        discount: Number(discount) || 0,
        additionalCharges: Number(additionalCharges) || 0,
      },
      inventory: {
        openingStock: openQty,
        availableStock:
          mode === "edit" && existingLens
            ? existingLens.inventory.availableStock
            : openQty,
        minimumStockLevel: Number(minimumStockLevel) || 0,
        reorderLevel: Number(reorderLevel) || 0,
        warehouseLocation: warehouseLocation.trim(),
        supplierId,
        batchNumber: batchNumber.trim(),
        stockUnit,
        trackByVariant,
      },
      images,
      documents,
      variants: existingLens?.variants || [],
      transactions: existingLens?.transactions || [],
      purchaseHistory: existingLens?.purchaseHistory || [],
      salesHistory: existingLens?.salesHistory || [],
    };

    if (mode === "edit" && existingLens) {
      updateLens(existingLens.id, payload);
      router.push(
        `/dashboard/product-master/contact-lens-master/view?id=${existingLens.id}`
      );
    } else {
      const created = addLens(payload);
      router.push(
        `/dashboard/product-master/contact-lens-master/view?id=${created.id}`
      );
    }
  };

  return (
    <Wrapper>
      <Box sx={{ maxWidth: 1400, mx: "auto", pb: 5 }}>
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            mb: 2.5,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <IconButton
              onClick={() =>
                router.push("/dashboard/product-master/contact-lens-master")
              }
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
                Product Master / Lens Master / {mode === "edit" ? "Edit" : "Add New Lens"}
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 700, color: COLORS.text_primary }}>
                {mode === "edit" ? "Edit Lens" : "Add New Lens"}
              </Typography>
            </Box>
          </Box>
          <Chip
            label={`Step ${activeStep + 1} of ${STEP_LABELS.length}`}
            size="small"
            sx={{
              fontWeight: 600,
              backgroundColor: COLORS.active_bg,
              color: COLORS.primary,
              border: `1px solid ${COLORS.active_border}`,
            }}
          />
        </Box>

        {/* Stepper Card */}
        <Card
          elevation={0}
          sx={{
            p: { xs: 2, md: 2.5 },
            borderRadius: "14px",
            backgroundColor: COLORS.white,
            border: `1px solid ${COLORS.sidebar_border}`,
            mb: 3,
          }}
        >
          <Stepper activeStep={activeStep} alternativeLabel>
            {STEP_LABELS.map((label, idx) => (
              <Step
                key={label}
                completed={idx < activeStep}
                sx={{ cursor: "pointer" }}
                onClick={() => {
                  if (idx <= activeStep || validateStep(0)) {
                    setActiveStep(idx);
                  }
                }}
              >
                <StepLabel
                  sx={{
                    "& .MuiStepLabel-label": {
                      fontSize: "0.76rem",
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

        <Grid container spacing={3} sx={{ alignItems: "flex-start" }}>
          {/* Active Step Card */}
          <Grid size={{ xs: 12, lg: 8.5 }}>
            <Card
              elevation={0}
              sx={{
                p: { xs: 2.25, md: 3 },
                borderRadius: "16px",
                backgroundColor: COLORS.white,
                border: `1px solid ${COLORS.sidebar_border}`,
                boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
              }}
            >
              {/* STEP 0: BASIC INFO */}
              {activeStep === 0 && (
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                    Step 1: Basic Information
                  </Typography>
                  <Typography sx={{ fontSize: "0.82rem", color: COLORS.text_muted, mb: 2.5 }}>
                    Enter core lens identity, brand, category, and catalogue description.
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 6 }}>
                      <TextField
                        required
                        fullWidth
                        size="small"
                        label="Lens Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                      <Box sx={{ display: "flex", gap: 0.75 }}>
                        <TextField
                          required
                          fullWidth
                          size="small"
                          label="SKU / Code"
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
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                      <TextField
                        fullWidth
                        size="small"
                        label="Barcode"
                        value={barcode}
                        onChange={(e) => setBarcode(e.target.value)}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                      <Box sx={{ display: "flex", gap: 0.75 }}>
                        <TextField
                          select
                          fullWidth
                          size="small"
                          label="Brand"
                          value={brandId}
                          onChange={(e) => setBrandId(e.target.value)}
                        >
                          {brands.map((b) => (
                            <MenuItem key={b.id} value={b.id}>
                              {b.name}
                            </MenuItem>
                          ))}
                        </TextField>
                        <Tooltip title="Add new brand" arrow>
                          <IconButton
                            onClick={() => setBrandDialogOpen(true)}
                            sx={{
                              border: `1px solid ${COLORS.sidebar_border}`,
                              borderRadius: "8px",
                              color: COLORS.primary,
                            }}
                          >
                            <AddRounded sx={{ fontSize: 20 }} />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                      <TextField
                        select
                        fullWidth
                        size="small"
                        label="Lens Category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value as LensCategory)}
                      >
                        {LENS_CATEGORIES.map((c) => (
                          <MenuItem key={c} value={c}>
                            {c}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                      <TextField
                        select
                        fullWidth
                        size="small"
                        label="Lens Type"
                        value={lensType}
                        onChange={(e) => setLensType(e.target.value as LensType)}
                      >
                        {LENS_TYPES.map((t) => (
                          <MenuItem key={t} value={t}>
                            {t}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        size="small"
                        label="Model / Series"
                        value={modelSeries}
                        onChange={(e) => setModelSeries(e.target.value)}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        select
                        fullWidth
                        size="small"
                        label="Status"
                        value={status}
                        onChange={(e) => setStatus(e.target.value as LensStatus)}
                      >
                        <MenuItem value="Active">Active</MenuItem>
                        <MenuItem value="Inactive">Inactive</MenuItem>
                      </TextField>
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField
                        fullWidth
                        size="small"
                        multiline
                        rows={3}
                        label="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                      />
                    </Grid>
                  </Grid>
                </Box>
              )}

              {/* STEP 1: TECHNICAL SPECIFICATIONS */}
              {activeStep === 1 && (
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                    Step 2: Technical Specifications
                  </Typography>
                  <Typography sx={{ fontSize: "0.82rem", color: COLORS.text_muted, mb: 2.5 }}>
                    Define material, refractive index, lens design, dimensions, and origin.
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <TextField select fullWidth size="small" label="Lens Material" value={material} onChange={(e) => setMaterial(e.target.value as LensMaterial)}>
                        {LENS_MATERIALS.map((m) => (
                          <MenuItem key={m} value={m}>{m}</MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <TextField select fullWidth size="small" label="Lens Index" value={index} onChange={(e) => setIndex(e.target.value as LensIndex)}>
                        {LENS_INDICES.map((i) => (
                          <MenuItem key={i} value={i}>{i}</MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <TextField select fullWidth size="small" label="Lens Design" value={design} onChange={(e) => setDesign(e.target.value as LensDesign)}>
                        {LENS_DESIGNS.map((d) => (
                          <MenuItem key={d} value={d}>{d}</MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <TextField fullWidth size="small" label="Lens Colour" value={colour} onChange={(e) => setColour(e.target.value)} />
                    </Grid>
                    <Grid size={{ xs: 6, sm: 4 }}>
                      <TextField fullWidth size="small" type="number" label="Diameter (mm)" value={diameter} onChange={(e) => setDiameter(e.target.value)} />
                    </Grid>
                    <Grid size={{ xs: 6, sm: 4 }}>
                      <TextField fullWidth size="small" type="number" label="Base Curve" slotProps={{ htmlInput: { step: 0.1 } }} value={baseCurve} onChange={(e) => setBaseCurve(e.target.value)} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <TextField fullWidth size="small" label="UV Protection" value={uvProtection} onChange={(e) => setUvProtection(e.target.value)} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <TextField fullWidth size="small" label="Manufacturer" value={manufacturer} onChange={(e) => setManufacturer(e.target.value)} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <TextField fullWidth size="small" label="Country of Origin" value={countryOfOrigin} onChange={(e) => setCountryOfOrigin(e.target.value)} />
                    </Grid>
                  </Grid>
                </Box>
              )}

              {/* STEP 2: POWER CONFIGURATION */}
              {activeStep === 2 && (
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                    Step 3: Lens Power Configuration
                  </Typography>
                  <Typography sx={{ fontSize: "0.82rem", color: COLORS.text_muted, mb: 2.5 }}>
                    Stored separately from customer prescriptions. Specific variants are added manually or via CSV after saving.
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 4 }}>
                      <Box sx={{ p: 2, borderRadius: "12px", backgroundColor: "#f8fafc", border: `1px solid ${COLORS.sidebar_border}` }}>
                        <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: COLORS.primary, mb: 1.5 }}>SPHERE (SPH)</Typography>
                        <Grid container spacing={1.25}>
                          <Grid size={{ xs: 6 }}><TextField fullWidth size="small" type="number" label="Min" slotProps={{ htmlInput: { step: 0.25 } }} value={sphMin} onChange={(e) => setSphMin(e.target.value)} /></Grid>
                          <Grid size={{ xs: 6 }}><TextField fullWidth size="small" type="number" label="Max" slotProps={{ htmlInput: { step: 0.25 } }} value={sphMax} onChange={(e) => setSphMax(e.target.value)} /></Grid>
                          <Grid size={{ xs: 12 }}>
                            <TextField select fullWidth size="small" label="Step" value={sphStep} onChange={(e) => setSphStep(Number(e.target.value) as PowerStep)}>
                              {POWER_STEPS.map((s) => (<MenuItem key={s} value={s}>{s.toFixed(2)} D</MenuItem>))}
                            </TextField>
                          </Grid>
                        </Grid>
                      </Box>
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                      <Box sx={{ p: 2, borderRadius: "12px", backgroundColor: "#f8fafc", border: `1px solid ${COLORS.sidebar_border}` }}>
                        <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: "#4f46e5", mb: 1.5 }}>CYLINDER (CYL)</Typography>
                        <Grid container spacing={1.25}>
                          <Grid size={{ xs: 6 }}><TextField fullWidth size="small" type="number" label="Min" slotProps={{ htmlInput: { step: 0.25 } }} value={cylMin} onChange={(e) => setCylMin(e.target.value)} /></Grid>
                          <Grid size={{ xs: 6 }}><TextField fullWidth size="small" type="number" label="Max" slotProps={{ htmlInput: { step: 0.25 } }} value={cylMax} onChange={(e) => setCylMax(e.target.value)} /></Grid>
                          <Grid size={{ xs: 12 }}>
                            <TextField select fullWidth size="small" label="Step" value={cylStep} onChange={(e) => setCylStep(Number(e.target.value) as PowerStep)}>
                              {POWER_STEPS.map((s) => (<MenuItem key={s} value={s}>{s.toFixed(2)} D</MenuItem>))}
                            </TextField>
                          </Grid>
                        </Grid>
                      </Box>
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                      <Box sx={{ p: 2, borderRadius: "12px", backgroundColor: "#f8fafc", border: `1px solid ${COLORS.sidebar_border}` }}>
                        <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: "#0891b2", mb: 1.5 }}>ADDITION (ADD)</Typography>
                        <Grid container spacing={1.25}>
                          <Grid size={{ xs: 6 }}><TextField fullWidth size="small" type="number" label="Min" slotProps={{ htmlInput: { step: 0.25 } }} value={addMin} onChange={(e) => setAddMin(e.target.value)} /></Grid>
                          <Grid size={{ xs: 6 }}><TextField fullWidth size="small" type="number" label="Max" slotProps={{ htmlInput: { step: 0.25 } }} value={addMax} onChange={(e) => setAddMax(e.target.value)} /></Grid>
                          <Grid size={{ xs: 12 }}>
                            <TextField select fullWidth size="small" label="Step" value={addStep} onChange={(e) => setAddStep(Number(e.target.value) as PowerStep)}>
                              {POWER_STEPS.map((s) => (<MenuItem key={s} value={s}>{s.toFixed(2)} D</MenuItem>))}
                            </TextField>
                          </Grid>
                        </Grid>
                      </Box>
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 2, p: 1.75, borderRadius: "12px", backgroundColor: COLORS.active_bg, border: `1px solid ${COLORS.active_border}` }}>
                        <Box sx={{ display: "flex", gap: 3 }}>
                          <FormControlLabel control={<Switch checked={axisSupport} onChange={(e) => setAxisSupport(e.target.checked)} size="small" />} label="Axis Support (0°–180°)" />
                          <FormControlLabel control={<Switch checked={prismSupport} onChange={(e) => setPrismSupport(e.target.checked)} size="small" />} label="Prism Support" />
                        </Box>
                        <Chip size="small" label={`Space: ${powerStats.totalPossible.toLocaleString("en-IN")}`} sx={{ backgroundColor: COLORS.white, color: COLORS.primary, fontWeight: 600 }} />
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              )}

              {/* STEP 3: COATINGS */}
              {activeStep === 3 && (
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                    Step 4: Coating &amp; Features
                  </Typography>
                  <Typography sx={{ fontSize: "0.82rem", color: COLORS.text_muted, mb: 2.5 }}>
                    Select all coatings and protective treatments included with this lens.
                  </Typography>
                  <Grid container spacing={1.5}>
                    {LENS_COATINGS.map((c) => {
                      const selected = coatings.includes(c);
                      return (
                        <Grid key={c} size={{ xs: 6, sm: 4 }}>
                          <Box
                            onClick={() => toggleCoating(c)}
                            sx={{
                              p: 1.6,
                              borderRadius: "10px",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              border: `1px solid ${selected ? COLORS.primary : COLORS.sidebar_border}`,
                              backgroundColor: selected ? COLORS.active_bg : COLORS.white,
                            }}
                          >
                            <Typography sx={{ fontSize: "0.84rem", fontWeight: selected ? 600 : 500, color: selected ? COLORS.primary : COLORS.text_secondary }}>
                              {c}
                            </Typography>
                            {selected && <CheckCircleRounded sx={{ fontSize: 18, color: COLORS.primary }} />}
                          </Box>
                        </Grid>
                      );
                    })}
                  </Grid>
                </Box>
              )}

              {/* STEP 4: PRICING */}
              {activeStep === 4 && (
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                    Step 5: Pricing Information
                  </Typography>
                  <Typography sx={{ fontSize: "0.82rem", color: COLORS.text_muted, mb: 2.5 }}>
                    Set purchase cost, selling price, GST rate, discount, and additional charges.
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 6, sm: 3 }}><TextField fullWidth size="small" type="number" label="Purchase Price (₹)" value={purchasePrice} onChange={(e) => setPurchasePrice(e.target.value)} /></Grid>
                    <Grid size={{ xs: 6, sm: 3 }}><TextField fullWidth size="small" type="number" label="Selling Price (₹)" value={sellingPrice} onChange={(e) => setSellingPrice(e.target.value)} /></Grid>
                    <Grid size={{ xs: 6, sm: 3 }}><TextField fullWidth size="small" type="number" label="Wholesale Price (₹)" value={wholesalePrice} onChange={(e) => setWholesalePrice(e.target.value)} /></Grid>
                    <Grid size={{ xs: 6, sm: 3 }}><TextField fullWidth size="small" type="number" label="MRP (₹)" value={mrp} onChange={(e) => setMrp(e.target.value)} /></Grid>
                    <Grid size={{ xs: 4 }}>
                      <TextField select fullWidth size="small" label="GST Rate (%)" value={gstRate} onChange={(e) => setGstRate(Number(e.target.value))}>
                        {GST_RATES.map((rate) => (<MenuItem key={rate} value={rate}>{rate}%</MenuItem>))}
                      </TextField>
                    </Grid>
                    <Grid size={{ xs: 4 }}><TextField fullWidth size="small" type="number" label="Discount (%)" value={discount} onChange={(e) => setDiscount(e.target.value)} /></Grid>
                    <Grid size={{ xs: 4 }}><TextField fullWidth size="small" type="number" label="Additional Charges (₹)" value={additionalCharges} onChange={(e) => setAdditionalCharges(e.target.value)} /></Grid>
                  </Grid>
                </Box>
              )}

              {/* STEP 5: INVENTORY */}
              {activeStep === 5 && (
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                    Step 6: Inventory Information
                  </Typography>
                  <Typography sx={{ fontSize: "0.82rem", color: COLORS.text_muted, mb: 2.5 }}>
                    Initialize stock quantities, reorder thresholds, supplier, and warehouse location.
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 6, sm: 3 }}>
                      <TextField fullWidth size="small" type="number" label="Opening Stock" disabled={mode === "edit"} helperText={mode === "edit" ? "Use Stock Movements" : undefined} value={openingStock} onChange={(e) => setOpeningStock(e.target.value)} />
                    </Grid>
                    <Grid size={{ xs: 6, sm: 3 }}><TextField fullWidth size="small" type="number" label="Min Stock Level" value={minimumStockLevel} onChange={(e) => setMinimumStockLevel(e.target.value)} /></Grid>
                    <Grid size={{ xs: 6, sm: 3 }}><TextField fullWidth size="small" type="number" label="Reorder Level" value={reorderLevel} onChange={(e) => setReorderLevel(e.target.value)} /></Grid>
                    <Grid size={{ xs: 6, sm: 3 }}>
                      <TextField select fullWidth size="small" label="Stock Unit" value={stockUnit} onChange={(e) => setStockUnit(e.target.value as "Pair" | "Box" | "Piece")}>
                        <MenuItem value="Pair">Pair</MenuItem>
                        <MenuItem value="Box">Box</MenuItem>
                        <MenuItem value="Piece">Piece</MenuItem>
                      </TextField>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}><TextField fullWidth size="small" label="Warehouse / Location" value={warehouseLocation} onChange={(e) => setWarehouseLocation(e.target.value)} /></Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <TextField select fullWidth size="small" label="Supplier" value={supplierId} onChange={(e) => setSupplierId(e.target.value)}>
                        {suppliers.map((s) => (<MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>))}
                      </TextField>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}><TextField fullWidth size="small" label="Batch Number" value={batchNumber} onChange={(e) => setBatchNumber(e.target.value)} /></Grid>
                    <Grid size={{ xs: 12 }}>
                      <FormControlLabel control={<Switch checked={trackByVariant} onChange={(e) => setTrackByVariant(e.target.checked)} />} label="Track inventory by lens variant (power-wise stock)" />
                    </Grid>
                  </Grid>
                </Box>
              )}

              {/* STEP 6: MEDIA & REVIEW */}
              {activeStep === 6 && (
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                    Step 7: Media, Documents &amp; Review
                  </Typography>
                  <Typography sx={{ fontSize: "0.82rem", color: COLORS.text_muted, mb: 2.5 }}>
                    Upload product photos/documents and review your lens configuration before saving.
                  </Typography>
                  <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Paper variant="outlined" sx={{ p: 2, borderRadius: "12px", borderStyle: "dashed" }}>
                        <Typography sx={{ fontSize: "0.85rem", fontWeight: 700, mb: 1 }}>Product Images</Typography>
                        <Button component="label" variant="outlined" size="small" startIcon={<CloudUploadOutlined />} sx={{ textTransform: "none", mb: 1.5 }}>
                          Upload Images
                          <input hidden multiple type="file" accept="image/*" onChange={handleImageUpload} />
                        </Button>
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                          {images.map((img) => (
                            <Box key={img.id} sx={{ position: "relative", width: 72, height: 72, borderRadius: "8px", overflow: "hidden", border: `2px solid ${img.isPrimary ? COLORS.primary : COLORS.sidebar_border}` }}>
                              <Box component="img" src={img.url} alt={img.name} sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
                              <IconButton size="small" onClick={() => setAsPrimaryImage(img.id)} sx={{ position: "absolute", bottom: 2, left: 2, backgroundColor: img.isPrimary ? COLORS.primary : "rgba(15,23,42,0.6)", color: "#fff", p: 0.25 }}>
                                <StarRounded sx={{ fontSize: 12 }} />
                              </IconButton>
                              <IconButton size="small" onClick={() => setImages((prev) => prev.filter((i) => i.id !== img.id))} sx={{ position: "absolute", top: 2, right: 2, backgroundColor: "rgba(15,23,42,0.65)", color: "#fff", p: 0.25 }}>
                                <DeleteOutlineRounded sx={{ fontSize: 12 }} />
                              </IconButton>
                            </Box>
                          ))}
                        </Box>
                      </Paper>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Paper variant="outlined" sx={{ p: 2, borderRadius: "12px", borderStyle: "dashed" }}>
                        <Typography sx={{ fontSize: "0.85rem", fontWeight: 700, mb: 1 }}>Documents</Typography>
                        <Box sx={{ display: "flex", gap: 1, mb: 1.5 }}>
                          <Button component="label" variant="outlined" size="small" startIcon={<DescriptionOutlined />} sx={{ textTransform: "none" }}>
                            Tech Spec
                            <input hidden multiple type="file" accept=".pdf,.doc,.docx" onChange={(e) => handleDocumentUpload(e, "Technical Specification")} />
                          </Button>
                          <Button component="label" variant="outlined" size="small" startIcon={<DescriptionOutlined />} sx={{ textTransform: "none" }}>
                            Warranty
                            <input hidden multiple type="file" accept=".pdf,.doc,.docx" onChange={(e) => handleDocumentUpload(e, "Warranty")} />
                          </Button>
                        </Box>
                        {documents.map((doc) => (
                          <Box key={doc.id} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 0.5 }}>
                            <Typography sx={{ fontSize: "0.78rem" }}>{doc.name} ({doc.type})</Typography>
                            <IconButton size="small" onClick={() => setDocuments((prev) => prev.filter((d) => d.id !== doc.id))}><DeleteOutlineRounded sx={{ fontSize: 15 }} /></IconButton>
                          </Box>
                        ))}
                      </Paper>
                    </Grid>
                  </Grid>

                  <Divider sx={{ my: 2 }} />
                  <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", mb: 1.5 }}>Summary Review</Typography>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Typography sx={{ fontSize: "0.82rem" }}><strong>Lens:</strong> {name || "—"} ({sku || "—"})</Typography>
                      <Typography sx={{ fontSize: "0.82rem" }}><strong>Brand / Type:</strong> {selectedBrand?.name} • {category} • {lensType}</Typography>
                      <Typography sx={{ fontSize: "0.82rem" }}><strong>Specs:</strong> {material} • Index {index} • {design}</Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Typography sx={{ fontSize: "0.82rem" }}><strong>Power:</strong> SPH {formatPower(Number(sphMin))}..{formatPower(Number(sphMax))} | CYL {formatPower(Number(cylMin))}..{formatPower(Number(cylMax))}</Typography>
                      <Typography sx={{ fontSize: "0.82rem" }}><strong>Net Price:</strong> {formatCurrency(pricingSummary.netTotal)} (GST {gstRate}%)</Typography>
                      <Typography sx={{ fontSize: "0.82rem" }}><strong>Supplier / Stock:</strong> {selectedSupplier?.name || "—"} • {stockPreviewValue} {stockUnit}</Typography>
                    </Grid>
                  </Grid>
                </Box>
              )}

              {/* Navigation Footer */}
              <Divider sx={{ my: 3 }} />
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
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
                    onClick={() => router.push("/dashboard/product-master/contact-lens-master")}
                    sx={{ textTransform: "none", color: COLORS.text_secondary }}
                  >
                    Cancel
                  </Button>
                  {activeStep < STEP_LABELS.length - 1 ? (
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
                      {mode === "edit" ? "Save Changes" : "Create Lens"}
                    </Button>
                  )}
                </Box>
              </Box>
            </Card>
          </Grid>

          {/* Right Live Preview Card */}
          <Grid size={{ xs: 12, lg: 3.5 }}>
            <Card
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: "16px",
                backgroundColor: COLORS.white,
                border: `1px solid ${COLORS.sidebar_border}`,
                position: "sticky",
                top: 20,
              }}
            >
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: COLORS.text_muted, letterSpacing: "0.06em", textTransform: "uppercase", mb: 1.5 }}>
                Live Lens Preview
              </Typography>
              <Box sx={{ display: "flex", gap: 1.5, alignItems: "center", mb: 2 }}>
                <Box component="img" src={primaryImage} alt="Preview" sx={{ width: 60, height: 60, borderRadius: "12px", objectFit: "cover", border: `1px solid ${COLORS.sidebar_border}` }} />
                <Box sx={{ minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: "0.92rem" }} noWrap>{name.trim() || "Untitled Lens"}</Typography>
                  <Typography sx={{ fontSize: "0.74rem", color: COLORS.text_muted, fontFamily: "monospace" }} noWrap>{sku.trim() || "NO-SKU"}</Typography>
                  <Typography sx={{ fontSize: "0.74rem", color: COLORS.text_secondary }} noWrap>{selectedBrand?.name} • {lensType}</Typography>
                </Box>
              </Box>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.6, mb: 2 }}>
                <Chip size="small" label={material} sx={{ fontSize: "0.7rem" }} />
                <Chip size="small" label={`Index ${index}`} sx={{ fontSize: "0.7rem", fontWeight: 600 }} />
                <Chip size="small" label={design} sx={{ fontSize: "0.7rem" }} />
              </Box>
              <Divider sx={{ my: 1.5 }} />
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                <Typography sx={{ fontSize: "0.8rem", color: COLORS.text_secondary }}>Net Price</Typography>
                <Typography sx={{ fontSize: "0.95rem", fontWeight: 800, color: COLORS.primary }}>{formatCurrency(pricingSummary.netTotal)}</Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                <Typography sx={{ fontSize: "0.78rem", color: COLORS.text_secondary }}>Est. Margin</Typography>
                <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: pricingSummary.margin >= 0 ? "#059669" : COLORS.error }}>
                  {formatCurrency(pricingSummary.margin)} ({pricingSummary.marginPct.toFixed(1)}%)
                </Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography sx={{ fontSize: "0.78rem", color: COLORS.text_secondary }}>Stock</Typography>
                <Typography sx={{ fontSize: "0.78rem", fontWeight: 600 }}>{stockPreviewValue} {stockUnit} ({stockPreviewStatus})</Typography>
              </Box>
            </Card>
          </Grid>
        </Grid>

        {/* Inline Add Brand Dialog */}
        <Dialog open={brandDialogOpen} onClose={() => setBrandDialogOpen(false)} maxWidth="xs" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>Add New Brand</DialogTitle>
          <DialogContent>
            <TextField autoFocus fullWidth size="small" label="Brand Name" sx={{ mt: 1 }} value={newBrandName} onChange={(e) => setNewBrandName(e.target.value)} />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setBrandDialogOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleAddBrand} sx={{ backgroundColor: COLORS.primary }}>Add Brand</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Wrapper>
  );
};

export default LensFormView;
