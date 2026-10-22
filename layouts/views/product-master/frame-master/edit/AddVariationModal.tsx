"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
  IconButton,
  FormControlLabel,
  Switch,
} from "@mui/material";
import { CloseRounded } from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import { FrameVariation } from "./types";

interface AddVariationModalProps {
  open: boolean;
  item: FrameVariation | null;
  onClose: () => void;
  onSave: (variation: Partial<FrameVariation>) => void;
}

const AddVariationModal = ({ open, item, onClose, onSave }: AddVariationModalProps) => {
  const [colourCode, setColourCode] = useState("");
  const [size, setSize] = useState("");
  const [frameFrontColour, setFrameFrontColour] = useState("");
  const [sku, setSku] = useState("");
  const [barcode, setBarcode] = useState("");
  const [srp, setSrp] = useState("");
  const [buyingPriceLocation, setBuyingPriceLocation] = useState("Noida120");
  const [buyingPrice, setBuyingPrice] = useState("");
  const [sellingPriceLocation, setSellingPriceLocation] = useState("Noida120");
  const [sellingPrice, setSellingPrice] = useState("");
  const [status, setStatus] = useState(true);

  useEffect(() => {
    if (item) {
      setColourCode(item.colourCode);
      setSize(item.size);
      setFrameFrontColour(item.frameFrontColour);
      setSku(item.sku);
      setBarcode(item.barcode);
      setSrp(item.srp);
      setBuyingPriceLocation(item.buyingPriceLocation);
      setBuyingPrice(item.buyingPrice);
      setSellingPriceLocation(item.sellingPriceLocation);
      setSellingPrice(item.sellingPrice);
      setStatus(item.status);
    } else {
      setColourCode("");
      setSize("");
      setFrameFrontColour("");
      setSku("");
      setBarcode("");
      setSrp("");
      setBuyingPriceLocation("Noida120");
      setBuyingPrice("");
      setSellingPriceLocation("Noida120");
      setSellingPrice("");
      setStatus(true);
    }
  }, [item, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: item?.id,
      colourCode: colourCode || "2900",
      size: size || "50",
      frameFrontColour: frameFrontColour || "BLACK",
      sku: sku || "0AN7258U290050",
      barcode: barcode || "7895653515648",
      srp: srp || "4690.00",
      buyingPriceLocation: buyingPriceLocation || "Noida120",
      buyingPrice: buyingPrice || "2072.40",
      sellingPriceLocation: sellingPriceLocation || "Noida120",
      sellingPrice: sellingPrice || "4690.00",
      status,
    });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: "14px",
            p: 1,
            backgroundColor: COLORS.white,
          },
        },
      }}
    >
      <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", pb: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: COLORS.text_primary, fontSize: "1.1rem" }}>
          {item ? "Edit Variation" : "Add Variation"}
        </Typography>
        <IconButton size="small" onClick={onClose} sx={{ color: COLORS.icon_clear }}>
          <CloseRounded sx={{ fontSize: 20 }} />
        </IconButton>
      </DialogTitle>

      <Box component="form" onSubmit={handleSubmit}>
        <DialogContent sx={{ py: 1.5 }}>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
            <TextField
              size="small"
              label="Colour Code"
              value={colourCode}
              onChange={(e) => setColourCode(e.target.value)}
              placeholder="e.g. 2900"
            />
            <TextField
              size="small"
              label="Size"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              placeholder="e.g. 50"
            />
            <TextField
              size="small"
              label="Frame Front Colour"
              value={frameFrontColour}
              onChange={(e) => setFrameFrontColour(e.target.value)}
              placeholder="e.g. BLACK"
            />
            <TextField
              size="small"
              label="SKU"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              placeholder="e.g. 0AN7258U290050"
            />
            <TextField
              size="small"
              label="Barcode"
              value={barcode}
              onChange={(e) => setBarcode(e.target.value)}
              placeholder="e.g. 7895653515648"
            />
            <TextField
              size="small"
              label="SRP"
              value={srp}
              onChange={(e) => setSrp(e.target.value)}
              placeholder="e.g. 4690.00"
            />
            <TextField
              size="small"
              label="Buying Price Location"
              value={buyingPriceLocation}
              onChange={(e) => setBuyingPriceLocation(e.target.value)}
              placeholder="e.g. Noida120"
            />
            <TextField
              size="small"
              label="Buying Price"
              value={buyingPrice}
              onChange={(e) => setBuyingPrice(e.target.value)}
              placeholder="e.g. 2072.40"
            />
            <TextField
              size="small"
              label="Selling Price Location"
              value={sellingPriceLocation}
              onChange={(e) => setSellingPriceLocation(e.target.value)}
              placeholder="e.g. Noida120"
            />
            <TextField
              size="small"
              label="Selling Price"
              value={sellingPrice}
              onChange={(e) => setSellingPrice(e.target.value)}
              placeholder="e.g. 4690.00"
            />
          </Box>

          <Box sx={{ mt: 2 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={status}
                  onChange={(e) => setStatus(e.target.checked)}
                  sx={{
                    "& .MuiSwitch-switchBase.Mui-checked": { color: COLORS.primary },
                    "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { backgroundColor: COLORS.primary },
                  }}
                />
              }
              label={<Typography sx={{ fontSize: "0.85rem", color: COLORS.text_primary }}>Active Status</Typography>}
            />
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button onClick={onClose} sx={{ textTransform: "none", color: COLORS.text_secondary }}>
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
              px: 2.5,
              "&:hover": { backgroundColor: COLORS.primary_hover },
            }}
          >
            {item ? "Save Changes" : "Add Variation"}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default AddVariationModal;
