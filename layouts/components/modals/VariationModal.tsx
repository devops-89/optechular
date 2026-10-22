"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Typography,
  TextField,
  FormControl,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Button,
  InputAdornment,
  IconButton,
} from "@mui/material";
import {
  AddCircleOutlineRounded,
  KeyboardArrowDownRounded,
  CloseRounded,
} from "@mui/icons-material";
import { useModal } from "@/store/useModal";
import { COLORS } from "@/utils/enum";
import { FrameVariation } from "@/layouts/views/product-master/frame-master/edit/types";

interface VariationModalProps {
  item?: FrameVariation | null;
  onSave: (variation: Partial<FrameVariation>) => void;
}

const LAUNCH_SEASONS = [
  "Select",
  "Spring / Summer 2024",
  "Fall / Winter 2024",
  "Spring / Summer 2025",
  "Fall / Winter 2025",
  "All Season",
];

export default function VariationModal({ item, onSave }: VariationModalProps) {
  const { hideModal } = useModal();

  // Basic Details
  const [colourCode, setColourCode] = useState("");
  const [size, setSize] = useState("");
  const [dbl, setDbl] = useState("");
  const [templeLength, setTempleLength] = useState("");
  const [launchSeason, setLaunchSeason] = useState("Select");
  const [photochromatic, setPhotochromatic] = useState(false);
  const [polarised, setPolarised] = useState(false);

  // Colors
  const [lensColor, setLensColor] = useState("");
  const [frameFrontColor, setFrameFrontColor] = useState("");
  const [templeColor, setTempleColor] = useState("");

  // Codes & Pricing
  const [skuCode, setSkuCode] = useState("");
  const [barcode, setBarcode] = useState("");
  const [srp, setSrp] = useState("");

  // Location Pricing
  const [locationName] = useState("Noida120");
  const [buyingPrice, setBuyingPrice] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [applyBuyingPrice, setApplyBuyingPrice] = useState("");
  const [applySellingPrice, setApplySellingPrice] = useState("");

  // Images (5 slots)
  const [images, setImages] = useState<string[]>(["", "", "", "", ""]);
  const [urlInputs, setUrlInputs] = useState<string[]>(["", "", "", "", ""]);
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (item) {
      setColourCode(item.colourCode || "");
      setSize(item.size || "");
      setDbl(item.dbl || "");
      setTempleLength(item.templeLength || "");
      setLaunchSeason(item.launchSeason || "Select");
      setPhotochromatic(item.photochromatic ?? false);
      setPolarised(item.polarised ?? false);

      setLensColor(item.lensColor || "");
      setFrameFrontColor(item.frameFrontColour || "");
      setTempleColor(item.templeColor || "");

      setSkuCode(item.sku || "");
      setBarcode(item.barcode || "");
      setSrp(item.srp || "");

      setBuyingPrice(item.buyingPrice || "1200");
      setSellingPrice(item.sellingPrice || "4690");

      if (item.images && item.images.length > 0) {
        const slotImages = ["", "", "", "", ""];
        item.images.slice(0, 5).forEach((img, idx) => {
          slotImages[idx] = img;
        });
        setImages(slotImages);
      }
    } else {
      setColourCode("");
      setSize("");
      setDbl("");
      setTempleLength("");
      setLaunchSeason("Select");
      setPhotochromatic(false);
      setPolarised(false);

      setLensColor("");
      setFrameFrontColor("");
      setTempleColor("");

      setSkuCode("OAN7258U300055");
      setBarcode("2O09ZIRX9SZ6J");
      setSrp("4690");

      setBuyingPrice("1200");
      setSellingPrice("4690");
      setImages(["", "", "", "", ""]);
    }
  }, [item]);

  // Generate random barcode
  const handleGenerateBarcode = () => {
    const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let code = "";
    for (let i = 0; i < 13; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setBarcode(code);
  };

  // Bulk Apply
  const handleApplyBuyingAll = () => {
    if (applyBuyingPrice.trim()) {
      setBuyingPrice(applyBuyingPrice.trim());
    }
  };

  const handleApplySellingAll = () => {
    if (applySellingPrice.trim()) {
      setSellingPrice(applySellingPrice.trim());
    }
  };

  // Image upload handling
  const handleFileUpload = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 500 * 1024) {
        alert("File size exceeds 500KB limit.");
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setImages((prev) => {
          const next = [...prev];
          next[index] = result;
          return next;
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddUrl = (index: number) => {
    const url = urlInputs[index]?.trim();
    if (url) {
      setImages((prev) => {
        const next = [...prev];
        next[index] = url;
        return next;
      });
      setUrlInputs((prev) => {
        const next = [...prev];
        next[index] = "";
        return next;
      });
    }
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => {
      const next = [...prev];
      next[index] = "";
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: item?.id,
      colourCode: colourCode || "2900",
      size: size || "50",
      dbl,
      templeLength,
      launchSeason,
      photochromatic,
      polarised,
      lensColor,
      frameFrontColour: frameFrontColor || "BLACK",
      templeColor,
      sku: skuCode || "OAN7258U300055",
      barcode: barcode || "2O09ZIRX9SZ6J",
      srp: srp || "4690",
      buyingPriceLocation: locationName,
      buyingPrice: buyingPrice || "1200",
      sellingPriceLocation: locationName,
      sellingPrice: sellingPrice || "4690",
      images: images.filter((img) => Boolean(img)),
      status: item?.status ?? true,
    });
    hideModal();
  };

  const isEdit = Boolean(item);

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate sx={{ width: "100%", color: COLORS.text_primary }}>
      {/* Header matching screenshot: ⊕ Create Variation */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 3 }}>
        <AddCircleOutlineRounded sx={{ color: COLORS.primary, fontSize: 26 }} />
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: COLORS.text_primary,
            fontSize: "1.3rem",
            letterSpacing: "-0.01em",
          }}
        >
          {isEdit ? "Edit Variation" : "Create Variation"}
        </Typography>
      </Box>

      {/* Main Form Fields Container */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.2 }}>
        {/* Row 1: Colour Code, Size, DBL, Temple Length */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr 1fr" },
            gap: 2,
          }}
        >
          <Box>
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
              Colour Code <Box component="span" sx={{ color: COLORS.error }}>*</Box>
            </Typography>
            <TextField
              fullWidth
              size="small"
              value={colourCode}
              onChange={(e) => setColourCode(e.target.value)}
              placeholder="e.g. 2900"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  backgroundColor: COLORS.white,
                  fontSize: "0.85rem",
                  "& fieldset": { borderColor: COLORS.search_border },
                  "&:hover fieldset": { borderColor: COLORS.border_hover },
                  "&.Mui-focused fieldset": { borderColor: COLORS.primary },
                },
              }}
            />
          </Box>

          <Box>
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
              Size <Box component="span" sx={{ color: COLORS.error }}>*</Box>
            </Typography>
            <TextField
              fullWidth
              size="small"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              placeholder="e.g. 50"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  backgroundColor: COLORS.white,
                  fontSize: "0.85rem",
                  "& fieldset": { borderColor: COLORS.search_border },
                  "&:hover fieldset": { borderColor: COLORS.border_hover },
                  "&.Mui-focused fieldset": { borderColor: COLORS.primary },
                },
              }}
            />
          </Box>

          <Box>
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
              DBL
            </Typography>
            <TextField
              fullWidth
              size="small"
              value={dbl}
              onChange={(e) => setDbl(e.target.value)}
              placeholder="e.g. 18"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  backgroundColor: COLORS.white,
                  fontSize: "0.85rem",
                  "& fieldset": { borderColor: COLORS.search_border },
                  "&:hover fieldset": { borderColor: COLORS.border_hover },
                  "&.Mui-focused fieldset": { borderColor: COLORS.primary },
                },
              }}
            />
          </Box>

          <Box>
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
              Temple Length
            </Typography>
            <TextField
              fullWidth
              size="small"
              value={templeLength}
              onChange={(e) => setTempleLength(e.target.value)}
              placeholder="e.g. 145"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  backgroundColor: COLORS.white,
                  fontSize: "0.85rem",
                  "& fieldset": { borderColor: COLORS.search_border },
                  "&:hover fieldset": { borderColor: COLORS.border_hover },
                  "&.Mui-focused fieldset": { borderColor: COLORS.primary },
                },
              }}
            />
          </Box>
        </Box>

        {/* Row 2: Launch Season & Checkboxes */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.4fr 1.6fr" },
            gap: 2.5,
            alignItems: "flex-end",
          }}
        >
          <Box>
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
              Launch Season
            </Typography>
            <FormControl fullWidth size="small">
              <Select
                value={launchSeason}
                onChange={(e) => setLaunchSeason(e.target.value)}
                IconComponent={KeyboardArrowDownRounded}
                sx={{
                  borderRadius: "8px",
                  backgroundColor: COLORS.white,
                  fontSize: "0.85rem",
                  "& .MuiOutlinedInput-notchedOutline": { borderColor: COLORS.search_border },
                  "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: COLORS.border_hover },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: COLORS.primary },
                }}
              >
                {LAUNCH_SEASONS.map((season) => (
                  <MenuItem key={season} value={season} sx={{ fontSize: "0.85rem" }}>
                    {season}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 3, pb: 0.6 }}>
            <FormControlLabel
              control={
                <Checkbox
                  size="small"
                  checked={photochromatic}
                  onChange={(e) => setPhotochromatic(e.target.checked)}
                  sx={{ color: COLORS.primary, "&.Mui-checked": { color: COLORS.primary } }}
                />
              }
              label={<Typography sx={{ fontSize: "0.85rem", color: COLORS.text_primary }}>Photochromatic</Typography>}
            />
            <FormControlLabel
              control={
                <Checkbox
                  size="small"
                  checked={polarised}
                  onChange={(e) => setPolarised(e.target.checked)}
                  sx={{ color: COLORS.primary, "&.Mui-checked": { color: COLORS.primary } }}
                />
              }
              label={<Typography sx={{ fontSize: "0.85rem", color: COLORS.text_primary }}>Polarised</Typography>}
            />
          </Box>
        </Box>

        {/* Row 3: Lens Color, Frame Front Color, Temple Color */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr 1fr" },
            gap: 2,
          }}
        >
          <Box>
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
              Lens Color
            </Typography>
            <TextField
              fullWidth
              size="small"
              value={lensColor}
              onChange={(e) => setLensColor(e.target.value)}
              placeholder="e.g. Green Classic G-15"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  backgroundColor: COLORS.white,
                  fontSize: "0.85rem",
                  "& fieldset": { borderColor: COLORS.search_border },
                  "&:hover fieldset": { borderColor: COLORS.border_hover },
                  "&.Mui-focused fieldset": { borderColor: COLORS.primary },
                },
              }}
            />
          </Box>

          <Box>
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
              Frame Front Color
            </Typography>
            <TextField
              fullWidth
              size="small"
              value={frameFrontColor}
              onChange={(e) => setFrameFrontColor(e.target.value)}
              placeholder="e.g. BLACK"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  backgroundColor: COLORS.white,
                  fontSize: "0.85rem",
                  "& fieldset": { borderColor: COLORS.search_border },
                  "&:hover fieldset": { borderColor: COLORS.border_hover },
                  "&.Mui-focused fieldset": { borderColor: COLORS.primary },
                },
              }}
            />
          </Box>

          <Box>
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
              Temple Color
            </Typography>
            <TextField
              fullWidth
              size="small"
              value={templeColor}
              onChange={(e) => setTempleColor(e.target.value)}
              placeholder="e.g. BLACK"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  backgroundColor: COLORS.white,
                  fontSize: "0.85rem",
                  "& fieldset": { borderColor: COLORS.search_border },
                  "&:hover fieldset": { borderColor: COLORS.border_hover },
                  "&.Mui-focused fieldset": { borderColor: COLORS.primary },
                },
              }}
            />
          </Box>
        </Box>

        {/* Row 4: SKU Code*, Barcode* with [Generate] button, SRP* */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1.3fr 1fr" },
            gap: 2,
          }}
        >
          <Box>
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
              SKU Code <Box component="span" sx={{ color: COLORS.error }}>*</Box>
            </Typography>
            <TextField
              fullWidth
              size="small"
              value={skuCode}
              onChange={(e) => setSkuCode(e.target.value)}
              placeholder="e.g. OAN7258U300055"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  backgroundColor: COLORS.white,
                  fontSize: "0.85rem",
                  "& fieldset": { borderColor: COLORS.search_border },
                  "&:hover fieldset": { borderColor: COLORS.border_hover },
                  "&.Mui-focused fieldset": { borderColor: COLORS.primary },
                },
              }}
            />
          </Box>

          {/* Barcode with Generate Button */}
          <Box>
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
              Barcode <Box component="span" sx={{ color: COLORS.error }}>*</Box>
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              <TextField
                fullWidth
                size="small"
                value={barcode}
                onChange={(e) => setBarcode(e.target.value)}
                placeholder="Barcode"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    backgroundColor: COLORS.white,
                    fontSize: "0.85rem",
                    "& fieldset": { borderColor: COLORS.search_border },
                    "&:hover fieldset": { borderColor: COLORS.border_hover },
                    "&.Mui-focused fieldset": { borderColor: COLORS.primary },
                  },
                }}
              />
              <Button
                type="button"
                variant="contained"
                onClick={handleGenerateBarcode}
                sx={{
                  backgroundColor: COLORS.primary,
                  color: COLORS.white,
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: "0.825rem",
                  px: 2,
                  borderRadius: "8px",
                  flexShrink: 0,
                  boxShadow: "none",
                  "&:hover": {
                    backgroundColor: COLORS.primary_hover,
                    boxShadow: "none",
                  },
                }}
              >
                Generate
              </Button>
            </Box>
          </Box>

          <Box>
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
              SRP <Box component="span" sx={{ color: COLORS.error }}>*</Box>
            </Typography>
            <TextField
              fullWidth
              size="small"
              value={srp}
              onChange={(e) => setSrp(e.target.value)}
              placeholder="0"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Typography sx={{ fontSize: "0.85rem", color: COLORS.text_muted, fontWeight: 500 }}>
                        ₹
                      </Typography>
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  backgroundColor: COLORS.white,
                  fontSize: "0.85rem",
                  "& fieldset": { borderColor: COLORS.search_border },
                  "&:hover fieldset": { borderColor: COLORS.border_hover },
                  "&.Mui-focused fieldset": { borderColor: COLORS.primary },
                },
              }}
            />
          </Box>
        </Box>

        {/* Section: Location-Based Pricing */}
        <Box
          sx={{
            mt: 1,
            border: `1px solid ${COLORS.sidebar_border}`,
            borderRadius: "12px",
            p: 2.2,
            backgroundColor: COLORS.white,
          }}
        >
          {/* Section Header */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <AddCircleOutlineRounded sx={{ color: COLORS.primary, fontSize: 18 }} />
            <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", color: COLORS.text_primary }}>
              Location-Based Pricing
            </Typography>
          </Box>

          {/* Bulk Apply Bar */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2.5,
              mb: 2.5,
              p: 1.8,
              borderRadius: "10px",
              backgroundColor: COLORS.search_bg,
              border: `1px solid ${COLORS.sidebar_border_light}`,
            }}
          >
            {/* Apply Buying Price to All */}
            <Box>
              <Typography sx={{ fontSize: "0.78rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
                ₹ Apply Buying Price to All
              </Typography>
              <Box sx={{ display: "flex", gap: 1 }}>
                <TextField
                  fullWidth
                  size="small"
                  value={applyBuyingPrice}
                  onChange={(e) => setApplyBuyingPrice(e.target.value)}
                  placeholder="0.00"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                      backgroundColor: COLORS.white,
                      fontSize: "0.85rem",
                      "& fieldset": { borderColor: COLORS.search_border },
                    },
                  }}
                />
                <Button
                  type="button"
                  variant="contained"
                  onClick={handleApplyBuyingAll}
                  sx={{
                    backgroundColor: COLORS.primary,
                    color: COLORS.white,
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: "0.825rem",
                    px: 2,
                    borderRadius: "8px",
                    boxShadow: "none",
                    "&:hover": { backgroundColor: COLORS.primary_hover, boxShadow: "none" },
                  }}
                >
                  Apply
                </Button>
              </Box>
            </Box>

            {/* Apply Selling Price to All */}
            <Box>
              <Typography sx={{ fontSize: "0.78rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
                ₹ Apply Selling Price to All
              </Typography>
              <Box sx={{ display: "flex", gap: 1 }}>
                <TextField
                  fullWidth
                  size="small"
                  value={applySellingPrice}
                  onChange={(e) => setApplySellingPrice(e.target.value)}
                  placeholder="0.00"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                      backgroundColor: COLORS.white,
                      fontSize: "0.85rem",
                      "& fieldset": { borderColor: COLORS.search_border },
                    },
                  }}
                />
                <Button
                  type="button"
                  variant="contained"
                  onClick={handleApplySellingAll}
                  sx={{
                    backgroundColor: COLORS.primary,
                    color: COLORS.white,
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: "0.825rem",
                    px: 2,
                    borderRadius: "8px",
                    boxShadow: "none",
                    "&:hover": { backgroundColor: COLORS.primary_hover, boxShadow: "none" },
                  }}
                >
                  Apply
                </Button>
              </Box>
            </Box>
          </Box>

          {/* Location Pricing Table */}
          <Box sx={{ border: `1px solid ${COLORS.table_border}`, borderRadius: "8px", overflow: "hidden" }}>
            {/* Table Header */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1.2fr 2fr 2fr",
                px: 2,
                py: 1.2,
                backgroundColor: COLORS.table_header_bg,
                borderBottom: `1px solid ${COLORS.table_border}`,
              }}
            >
              <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: COLORS.table_header_text }}>
                LOCATION
              </Typography>
              <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: COLORS.table_header_text }}>
                BUYING PRICE
              </Typography>
              <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: COLORS.table_header_text }}>
                SELLING PRICE
              </Typography>
            </Box>

            {/* Table Row */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1.2fr 2fr 2fr",
                alignItems: "center",
                px: 2,
                py: 1.4,
                gap: 2,
                backgroundColor: COLORS.white,
              }}
            >
              <Typography sx={{ fontSize: "0.85rem", fontWeight: 600, color: COLORS.text_primary }}>
                {locationName}
              </Typography>

              <TextField
                size="small"
                value={buyingPrice}
                onChange={(e) => setBuyingPrice(e.target.value)}
                placeholder="0.00"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <Typography sx={{ fontSize: "0.85rem", color: COLORS.text_muted }}>₹</Typography>
                      </InputAdornment>
                    ),
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    backgroundColor: COLORS.white,
                    fontSize: "0.85rem",
                    "& fieldset": { borderColor: COLORS.search_border },
                  },
                }}
              />

              <TextField
                size="small"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(e.target.value)}
                placeholder="0.00"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <Typography sx={{ fontSize: "0.85rem", color: COLORS.text_muted }}>₹</Typography>
                      </InputAdornment>
                    ),
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    backgroundColor: COLORS.white,
                    fontSize: "0.85rem",
                    "& fieldset": { borderColor: COLORS.search_border },
                  },
                }}
              />
            </Box>
          </Box>
        </Box>

        {/* Section: Frame Images (Max 5 | 500KB each) */}
        <Box sx={{ mt: 1 }}>
          <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", color: COLORS.text_primary, mb: 1.5 }}>
            Frame Images (Max 5 | 500KB each)
          </Typography>

          {/* 5 Slots Grid */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2, 1fr)",
                sm: "repeat(3, 1fr)",
                md: "repeat(5, 1fr)",
              },
              gap: 1.5,
              mb: 1.5,
            }}
          >
            {[0, 1, 2, 3, 4].map((idx) => {
              const hasImage = Boolean(images[idx]);
              return (
                <Box
                  key={idx}
                  sx={{
                    border: `1px solid ${COLORS.sidebar_border}`,
                    borderRadius: "10px",
                    p: 1.4,
                    backgroundColor: COLORS.white,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "space-between",
                    minHeight: 180,
                    position: "relative",
                  }}
                >
                  {hasImage ? (
                    /* Image Preview Area */
                    <Box
                      sx={{
                        width: "100%",
                        height: 120,
                        position: "relative",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        overflow: "hidden",
                        borderRadius: "6px",
                        backgroundColor: COLORS.search_bg,
                      }}
                    >
                      <Box
                        component="img"
                        src={images[idx]}
                        alt={`Variation ${idx + 1}`}
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                        }}
                      />
                      <IconButton
                        size="small"
                        onClick={() => handleRemoveImage(idx)}
                        sx={{
                          position: "absolute",
                          top: 4,
                          right: 4,
                          backgroundColor: "rgba(15, 23, 42, 0.6)",
                          color: COLORS.white,
                          width: 22,
                          height: 22,
                          "&:hover": {
                            backgroundColor: COLORS.error,
                          },
                        }}
                      >
                        <CloseRounded sx={{ fontSize: 14 }} />
                      </IconButton>
                    </Box>
                  ) : (
                    /* Upload Area matching screenshot */
                    <>
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: "none" }}
                        ref={(el) => {
                          fileInputRefs.current[idx] = el;
                        }}
                        onChange={(e) => handleFileUpload(idx, e)}
                      />
                      <Box
                        onClick={() => fileInputRefs.current[idx]?.click()}
                        sx={{
                          width: "100%",
                          py: 2,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 0.6,
                          cursor: "pointer",
                          borderRadius: "6px",
                          border: `1px dashed ${COLORS.sidebar_border}`,
                          backgroundColor: COLORS.search_bg,
                          transition: "all 0.15s ease",
                          "&:hover": {
                            borderColor: COLORS.primary,
                            backgroundColor: COLORS.active_bg,
                          },
                        }}
                      >
                        <AddCircleOutlineRounded sx={{ fontSize: 22, color: COLORS.icon_muted }} />
                        <Typography sx={{ fontSize: "0.72rem", color: COLORS.text_secondary, fontWeight: 500 }}>
                          Upload Image
                        </Typography>
                      </Box>
                    </>
                  )}

                  {/* OR Divider */}
                  <Typography sx={{ fontSize: "0.68rem", color: COLORS.text_dim, my: 0.6, fontWeight: 500 }}>
                    OR
                  </Typography>

                  {/* Paste Image URL & Add URL Button */}
                  <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 0.6 }}>
                    <TextField
                      fullWidth
                      size="small"
                      placeholder="Paste image URL"
                      value={urlInputs[idx] || ""}
                      onChange={(e) => {
                        const val = e.target.value;
                        setUrlInputs((prev) => {
                          const next = [...prev];
                          next[idx] = val;
                          return next;
                        });
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "6px",
                          fontSize: "0.75rem",
                          height: 32,
                          "& fieldset": { borderColor: COLORS.search_border },
                        },
                      }}
                    />
                    <Button
                      fullWidth
                      size="small"
                      variant="contained"
                      onClick={() => handleAddUrl(idx)}
                      sx={{
                        backgroundColor: COLORS.primary,
                        color: COLORS.white,
                        textTransform: "none",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        py: 0.4,
                        borderRadius: "6px",
                        boxShadow: "none",
                        "&:hover": { backgroundColor: COLORS.primary_hover, boxShadow: "none" },
                      }}
                    >
                      Add URL
                    </Button>
                  </Box>
                </Box>
              );
            })}
          </Box>

          {/* Info Banner at bottom */}
          <Box
            sx={{
              p: 1.2,
              px: 2,
              borderRadius: "8px",
              backgroundColor: COLORS.active_bg,
              border: `1px solid ${COLORS.active_border}`,
            }}
          >
            <Typography sx={{ fontSize: "0.8rem", color: COLORS.text_secondary }}>
              The main image will be used as the primary display image.
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Actions Footer */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: 1.5,
          mt: 3.5,
          pt: 2.5,
          borderTop: `1px solid ${COLORS.sidebar_divider}`,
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
            px: 3,
            py: 0.8,
            "&:hover": {
              borderColor: COLORS.border_hover,
              backgroundColor: COLORS.hover_bg,
            },
          }}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          variant="contained"
          sx={{
            textTransform: "none",
            backgroundColor: COLORS.primary,
            color: COLORS.white,
            fontWeight: 600,
            fontSize: "0.875rem",
            borderRadius: "8px",
            px: 3.5,
            py: 0.85,
            boxShadow: `0 2px 8px ${COLORS.primary_glow}`,
            "&:hover": {
              backgroundColor: COLORS.primary_hover,
              boxShadow: `0 4px 12px ${COLORS.primary_glow}`,
            },
          }}
        >
          {isEdit ? "Update Variation" : "Create Variation"}
        </Button>
      </Box>
    </Box>
  );
}
