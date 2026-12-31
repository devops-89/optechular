"use client";

import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Grid,
  Typography,
  Alert,
  Box,
} from "@mui/material";
import { COLORS } from "@/utils/enum";
import {
  Lens,
  STOCK_MOVEMENT_TYPES,
  StockMovementType,
} from "./types";
import { useLensStore } from "./useLensStore";

interface StockMovementModalProps {
  open: boolean;
  onClose: () => void;
  lens: Lens | null;
  defaultVariantId?: string;
}

const OUTWARD_TYPES: StockMovementType[] = [
  "Stock Outward",
  "Sales Stock Deduction",
  "Purchase Return",
  "Damaged Stock",
  "Stock Transfer",
];

const StockMovementModal = ({
  open,
  onClose,
  lens,
  defaultVariantId,
}: StockMovementModalProps) => {
  const { recordStockMovement } = useLensStore();
  const [type, setType] = useState<StockMovementType>("Stock Inward");
  const [variantId, setVariantId] = useState<string>("");
  const [quantity, setQuantity] = useState<string>("1");
  const [referenceNo, setReferenceNo] = useState<string>("");
  const [warehouse, setWarehouse] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (lens && open) {
      setVariantId(defaultVariantId || "");
      setWarehouse(lens.inventory.warehouseLocation || "");
      setReferenceNo("");
      setNotes("");
      setQuantity("1");
      setType("Stock Inward");
      setError("");
    }
  }, [lens, open, defaultVariantId]);

  if (!lens) return null;

  const selectedVariant = lens.variants.find((v) => v.id === variantId);
  const currentStock = selectedVariant
    ? selectedVariant.stockQuantity
    : lens.inventory.availableStock;
  const qtyNum = Number(quantity) || 0;
  const delta =
    type === "Stock Adjustment"
      ? qtyNum
      : OUTWARD_TYPES.includes(type)
      ? -Math.abs(qtyNum)
      : Math.abs(qtyNum);
  const projectedStock = Math.max(0, currentStock + delta);

  const handleSubmit = () => {
    if (!qtyNum || (type !== "Stock Adjustment" && qtyNum <= 0)) {
      setError("Please enter a valid non-zero quantity.");
      return;
    }
    if (OUTWARD_TYPES.includes(type) && Math.abs(qtyNum) > currentStock) {
      setError(`Insufficient stock. Current available stock is ${currentStock}.`);
      return;
    }
    recordStockMovement({
      lensId: lens.id,
      variantId: variantId || undefined,
      type,
      quantity: qtyNum,
      referenceNo: referenceNo.trim(),
      warehouse: warehouse.trim() || lens.inventory.warehouseLocation,
      notes: notes.trim() || `${type} recorded`,
    });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 700, color: COLORS.text_primary, pb: 1 }}>
        Record Stock Movement
        <Typography sx={{ fontSize: "0.8125rem", color: COLORS.text_muted, fontWeight: 400, mt: 0.25 }}>
          {lens.name} ({lens.sku})
        </Typography>
      </DialogTitle>
      <DialogContent dividers>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              select
              fullWidth
              size="small"
              label="Movement Type"
              value={type}
              onChange={(e) => {
                setType(e.target.value as StockMovementType);
                setError("");
              }}
            >
              {STOCK_MOVEMENT_TYPES.map((t) => (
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
              type="number"
              label={
                type === "Stock Adjustment"
                  ? "Adjustment (+/- Qty)"
                  : "Quantity"
              }
              value={quantity}
              onChange={(e) => {
                setQuantity(e.target.value);
                setError("");
              }}
              helperText={
                type === "Stock Adjustment"
                  ? "Use negative number to reduce stock"
                  : undefined
              }
            />
          </Grid>

          {lens.variants.length > 0 && (
            <Grid size={{ xs: 12 }}>
              <TextField
                select
                fullWidth
                size="small"
                label="Lens Variant (Optional)"
                value={variantId}
                onChange={(e) => {
                  setVariantId(e.target.value);
                  setError("");
                }}
              >
                <MenuItem value="">All / Base Lens Stock</MenuItem>
                {lens.variants.map((v) => (
                  <MenuItem key={v.id} value={v.id}>
                    {v.variantSku} — SPH {v.sph >= 0 ? `+${v.sph.toFixed(2)}` : v.sph.toFixed(2)} / CYL {v.cyl >= 0 ? `+${v.cyl.toFixed(2)}` : v.cyl.toFixed(2)} (Stock: {v.stockQuantity})
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          )}

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              size="small"
              label="Reference No."
              placeholder="e.g. PO-2026-0501 / INV-1204"
              value={referenceNo}
              onChange={(e) => setReferenceNo(e.target.value)}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              size="small"
              label="Warehouse / Location"
              value={warehouse}
              onChange={(e) => setWarehouse(e.target.value)}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              size="small"
              multiline
              rows={2}
              label="Notes / Reason"
              placeholder="Add remark for audit trail..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </Grid>
        </Grid>

        <Box
          sx={{
            mt: 2.5,
            p: 1.5,
            borderRadius: "10px",
            backgroundColor: COLORS.search_bg,
            border: `1px solid ${COLORS.sidebar_border}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography sx={{ fontSize: "0.82rem", color: COLORS.text_secondary }}>
            Current Stock: <strong>{currentStock}</strong> {lens.inventory.stockUnit}
          </Typography>
          <Typography
            sx={{
              fontSize: "0.82rem",
              fontWeight: 700,
              color: projectedStock <= 0 ? COLORS.error : COLORS.primary,
            }}
          >
            New Stock: {projectedStock} {lens.inventory.stockUnit}
          </Typography>
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} sx={{ textTransform: "none", color: COLORS.text_secondary }}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          sx={{
            textTransform: "none",
            backgroundColor: COLORS.primary,
            "&:hover": { backgroundColor: COLORS.primary_hover },
            borderRadius: "8px",
            px: 3,
          }}
        >
          Save Movement
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default StockMovementModal;
