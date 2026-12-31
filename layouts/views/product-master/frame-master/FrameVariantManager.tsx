"use client";

import React, { useMemo, useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Alert,
  Chip,
} from "@mui/material";
import {
  AddRounded,
  SearchRounded,
  EditOutlined,
  DeleteOutlineRounded,
} from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import { FrameRecord, FrameVariant, formatINR } from "./frameTypes";
import { useFrameStore } from "./useFrameStore";

interface FrameVariantManagerProps {
  frame: FrameRecord;
}

const FrameVariantManager = ({ frame }: FrameVariantManagerProps) => {
  const { addVariant, updateVariant, deleteVariant } = useFrameStore();

  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<FrameVariant | null>(null);
  const [error, setError] = useState("");

  const [colour, setColour] = useState("");
  const [size, setSize] = useState(frame.size);
  const [sku, setSku] = useState("");
  const [barcode, setBarcode] = useState("");
  const [purchasePrice, setPurchasePrice] = useState(String(frame.purchasePrice));
  const [sellingPrice, setSellingPrice] = useState(String(frame.sellingPrice));
  const [stockQuantity, setStockQuantity] = useState("10");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return frame.variants.filter(
      (v) =>
        !q ||
        v.colour.toLowerCase().includes(q) ||
        v.size.toLowerCase().includes(q) ||
        v.sku.toLowerCase().includes(q) ||
        v.barcode.toLowerCase().includes(q)
    );
  }, [frame.variants, search]);

  const openAdd = () => {
    setEditing(null);
    setColour("");
    setSize(frame.size);
    setSku(`${frame.sku}-V${frame.variants.length + 1}`);
    setBarcode("");
    setPurchasePrice(String(frame.purchasePrice));
    setSellingPrice(String(frame.sellingPrice));
    setStockQuantity("10");
    setError("");
    setDialogOpen(true);
  };

  const openEdit = (v: FrameVariant) => {
    setEditing(v);
    setColour(v.colour);
    setSize(v.size);
    setSku(v.sku);
    setBarcode(v.barcode);
    setPurchasePrice(String(v.purchasePrice));
    setSellingPrice(String(v.sellingPrice));
    setStockQuantity(String(v.stockQuantity));
    setError("");
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (!colour.trim()) {
      setError("Colour is required.");
      return;
    }
    if (!size.trim()) {
      setError("Size is required.");
      return;
    }
    if (!sku.trim()) {
      setError("Variant SKU is required.");
      return;
    }
    const duplicate = frame.variants.some(
      (v) =>
        v.sku.toLowerCase() === sku.trim().toLowerCase() &&
        v.id !== editing?.id
    );
    if (duplicate) {
      setError(`Variant SKU "${sku.trim()}" already exists.`);
      return;
    }

    const payload = {
      colour: colour.trim(),
      size: size.trim(),
      sku: sku.trim(),
      barcode: barcode.trim(),
      purchasePrice: Number(purchasePrice) || 0,
      sellingPrice: Number(sellingPrice) || 0,
      stockQuantity: Math.max(0, Number(stockQuantity) || 0),
    };

    if (editing) {
      updateVariant(frame.id, editing.id, payload);
    } else {
      addVariant(frame.id, payload);
    }
    setDialogOpen(false);
  };

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1.5,
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <TextField
          size="small"
          placeholder="Search colour, size, SKU, barcode..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ minWidth: 260 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRounded sx={{ fontSize: 18, color: COLORS.search_icon }} />
                </InputAdornment>
              ),
            },
          }}
        />
        <Button
          size="small"
          variant="contained"
          startIcon={<AddRounded />}
          onClick={openAdd}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            backgroundColor: COLORS.primary,
            "&:hover": { backgroundColor: COLORS.primary_hover },
            borderRadius: "9px",
          }}
        >
          Add Variant
        </Button>
      </Box>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          borderRadius: "12px",
          border: `1px solid ${COLORS.table_border}`,
          overflowX: "hidden",
        }}
      >
        <Table
          size="small"
          sx={{
            width: "100%",
            tableLayout: "fixed",
            "& .MuiTableCell-root": { px: 1.25 },
          }}
        >
          <TableHead>
            <TableRow sx={{ backgroundColor: COLORS.table_header_bg }}>
              <TableCell sx={{ width: "16%", fontWeight: 600, fontSize: "0.72rem" }}>COLOUR</TableCell>
              <TableCell sx={{ width: "13%", fontWeight: 600, fontSize: "0.72rem" }}>SIZE</TableCell>
              <TableCell sx={{ width: "22%", fontWeight: 600, fontSize: "0.72rem" }}>SKU / BARCODE</TableCell>
              <TableCell align="right" sx={{ width: "13%", fontWeight: 600, fontSize: "0.72rem" }}>PURCHASE</TableCell>
              <TableCell align="right" sx={{ width: "13%", fontWeight: 600, fontSize: "0.72rem" }}>SELLING</TableCell>
              <TableCell align="center" sx={{ width: "11%", fontWeight: 600, fontSize: "0.72rem" }}>STOCK</TableCell>
              <TableCell align="right" sx={{ width: "12%", fontWeight: 600, fontSize: "0.72rem" }}>ACTIONS</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 5, color: COLORS.text_muted }}>
                  No frame variants added yet. Click &quot;Add Variant&quot; to create colour/size combinations.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((v) => (
                <TableRow key={v.id} hover>
                  <TableCell sx={{ fontSize: "0.82rem", fontWeight: 600 }}>
                    {v.colour}
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.8rem", color: COLORS.text_secondary }}>
                    {v.size}
                  </TableCell>
                  <TableCell sx={{ overflow: "hidden" }}>
                    <Typography sx={{ fontFamily: "monospace", fontSize: "0.78rem", fontWeight: 600 }} noWrap>
                      {v.sku}
                    </Typography>
                    <Typography sx={{ fontSize: "0.69rem", color: COLORS.text_muted }} noWrap>
                      {v.barcode || "No barcode"}
                    </Typography>
                  </TableCell>
                  <TableCell align="right" sx={{ fontSize: "0.8rem", color: COLORS.text_secondary }}>
                    {formatINR(v.purchasePrice)}
                  </TableCell>
                  <TableCell align="right" sx={{ fontSize: "0.82rem", fontWeight: 600 }}>
                    {formatINR(v.sellingPrice)}
                  </TableCell>
                  <TableCell align="center">
                    <Chip
                      size="small"
                      label={`${v.stockQuantity} pcs`}
                      sx={{
                        fontSize: "0.7rem",
                        fontWeight: 600,
                        backgroundColor: v.stockQuantity > 0 ? "#ecfdf5" : "#fef2f2",
                        color: v.stockQuantity > 0 ? "#047857" : "#b91c1c",
                      }}
                    />
                  </TableCell>
                  <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                    <Tooltip title="Edit Variant" arrow>
                      <IconButton size="small" onClick={() => openEdit(v)}>
                        <EditOutlined sx={{ fontSize: 17 }} />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete Variant" arrow>
                      <IconButton
                        size="small"
                        onClick={() => deleteVariant(frame.id, v.id)}
                        sx={{ color: COLORS.error }}
                      >
                        <DeleteOutlineRounded sx={{ fontSize: 17 }} />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add / Edit Variant Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>
          {editing ? "Edit Frame Variant" : "Add Frame Variant"}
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
                required
                fullWidth
                size="small"
                label="Colour"
                placeholder="e.g. Matte Black / Tortoise"
                value={colour}
                onChange={(e) => setColour(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                required
                fullWidth
                size="small"
                label="Size"
                placeholder="e.g. 52-18-145"
                value={size}
                onChange={(e) => setSize(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                required
                fullWidth
                size="small"
                label="SKU"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                size="small"
                label="Barcode"
                value={barcode}
                onChange={(e) => setBarcode(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 4 }}>
              <TextField
                fullWidth
                size="small"
                type="number"
                label="Purchase Price (₹)"
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 4 }}>
              <TextField
                fullWidth
                size="small"
                type="number"
                label="Selling Price (₹)"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 4 }}>
              <TextField
                fullWidth
                size="small"
                type="number"
                label="Stock Quantity"
                value={stockQuantity}
                onChange={(e) => setStockQuantity(e.target.value)}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSave}
            sx={{ backgroundColor: COLORS.primary }}
          >
            {editing ? "Update Variant" : "Save Variant"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default FrameVariantManager;
