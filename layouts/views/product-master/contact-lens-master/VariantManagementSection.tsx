"use client";

import React, { useMemo, useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  MenuItem,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Alert,
} from "@mui/material";
import {
  AddRounded,
  SearchRounded,
  EditOutlined,
  DeleteOutlineRounded,
  UploadFileOutlined,
  DownloadOutlined,
  SwapHorizRounded,
} from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import {
  Lens,
  LensStatus,
  LensVariant,
  deriveStockStatus,
  formatCurrency,
  formatPower,
} from "./types";
import { useLensStore } from "./useLensStore";

interface VariantManagementSectionProps {
  lens: Lens;
  onRecordStock: (variantId: string) => void;
}

const VariantManagementSection = ({
  lens,
  onRecordStock,
}: VariantManagementSectionProps) => {
  const { addVariant, updateVariant, deleteVariant, importVariants } =
    useLensStore();

  const [search, setSearch] = useState("");
  const [powerFilter, setPowerFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // Add / Edit Dialog
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingVariant, setEditingVariant] = useState<LensVariant | null>(null);
  const [formError, setFormError] = useState("");
  const [csvFeedback, setCsvFeedback] = useState("");

  const [variantSku, setVariantSku] = useState("");
  const [sph, setSph] = useState("0.00");
  const [cyl, setCyl] = useState("0.00");
  const [axis, setAxis] = useState("");
  const [add, setAdd] = useState("");
  const [diameter, setDiameter] = useState(String(lens.diameter));
  const [barcode, setBarcode] = useState("");
  const [purchasePrice, setPurchasePrice] = useState(
    String(lens.pricing.purchasePrice)
  );
  const [sellingPrice, setSellingPrice] = useState(
    String(lens.pricing.sellingPrice)
  );
  const [stockQuantity, setStockQuantity] = useState("10");
  const [minimumStock, setMinimumStock] = useState("4");
  const [status, setStatus] = useState<LensStatus>("Active");

  const filteredVariants = useMemo(() => {
    const q = search.trim().toLowerCase();
    return lens.variants.filter((v) => {
      const matchSearch =
        !q ||
        v.variantSku.toLowerCase().includes(q) ||
        v.barcode.toLowerCase().includes(q) ||
        formatPower(v.sph).includes(q) ||
        formatPower(v.cyl).includes(q);
      const matchPower =
        powerFilter === "All" ||
        (powerFilter === "Minus" && v.sph < 0) ||
        (powerFilter === "Plus" && v.sph > 0) ||
        (powerFilter === "Plano" && v.sph === 0) ||
        (powerFilter === "With CYL" && v.cyl !== 0);
      const matchStatus = statusFilter === "All" || v.status === statusFilter;
      return matchSearch && matchPower && matchStatus;
    });
  }, [lens.variants, search, powerFilter, statusFilter]);

  const openAdd = () => {
    setEditingVariant(null);
    setVariantSku(`${lens.sku}-V${lens.variants.length + 1}`);
    setSph("0.00");
    setCyl("0.00");
    setAxis("");
    setAdd("");
    setDiameter(String(lens.diameter));
    setBarcode("");
    setPurchasePrice(String(lens.pricing.purchasePrice));
    setSellingPrice(String(lens.pricing.sellingPrice));
    setStockQuantity("10");
    setMinimumStock("4");
    setStatus("Active");
    setFormError("");
    setDialogOpen(true);
  };

  const openEdit = (v: LensVariant) => {
    setEditingVariant(v);
    setVariantSku(v.variantSku);
    setSph(String(v.sph));
    setCyl(String(v.cyl));
    setAxis(v.axis !== undefined ? String(v.axis) : "");
    setAdd(v.add !== undefined ? String(v.add) : "");
    setDiameter(String(v.diameter));
    setBarcode(v.barcode);
    setPurchasePrice(String(v.purchasePrice));
    setSellingPrice(String(v.sellingPrice));
    setStockQuantity(String(v.stockQuantity));
    setMinimumStock(String(v.minimumStock));
    setStatus(v.status);
    setFormError("");
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (!variantSku.trim()) {
      setFormError("Variant SKU is required.");
      return;
    }
    const duplicate = lens.variants.some(
      (v) =>
        v.variantSku.toLowerCase() === variantSku.trim().toLowerCase() &&
        v.id !== editingVariant?.id
    );
    if (duplicate) {
      setFormError(`Variant SKU "${variantSku.trim()}" already exists.`);
      return;
    }

    const payload = {
      variantSku: variantSku.trim(),
      sph: Number(sph) || 0,
      cyl: Number(cyl) || 0,
      axis: axis === "" ? undefined : Number(axis),
      add: add === "" ? undefined : Number(add),
      diameter: Number(diameter) || lens.diameter,
      barcode: barcode.trim(),
      purchasePrice: Number(purchasePrice) || 0,
      sellingPrice: Number(sellingPrice) || 0,
      stockQuantity: Math.max(0, Number(stockQuantity) || 0),
      minimumStock: Math.max(0, Number(minimumStock) || 0),
      status,
    };

    if (editingVariant) {
      updateVariant(lens.id, editingVariant.id, payload);
    } else {
      addVariant(lens.id, payload);
    }
    setDialogOpen(false);
  };

  const handleDownloadTemplate = () => {
    const csv =
      "variantSku,sph,cyl,axis,add,diameter,barcode,purchasePrice,sellingPrice,stockQuantity,minimumStock,status\n" +
      `${lens.sku}-SM100,-1.00,0.00,,,${lens.diameter},8900000000001,${lens.pricing.purchasePrice},${lens.pricing.sellingPrice},10,4,Active\n` +
      `${lens.sku}-SM150,-1.50,-0.50,180,,${lens.diameter},8900000000002,${lens.pricing.purchasePrice},${lens.pricing.sellingPrice},8,4,Active`;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${lens.sku}-variants-template.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCsvImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length < 2) {
      setCsvFeedback("CSV file must include a header row and at least one variant row.");
      e.target.value = "";
      return;
    }

    const parsed = lines.slice(1).map((line) => {
      const cols = line.split(",").map((c) => c.trim());
      return {
        variantSku: cols[0] || "",
        sph: Number(cols[1]) || 0,
        cyl: Number(cols[2]) || 0,
        axis: cols[3] ? Number(cols[3]) : undefined,
        add: cols[4] ? Number(cols[4]) : undefined,
        diameter: Number(cols[5]) || lens.diameter,
        barcode: cols[6] || "",
        purchasePrice: Number(cols[7]) || lens.pricing.purchasePrice,
        sellingPrice: Number(cols[8]) || lens.pricing.sellingPrice,
        stockQuantity: Math.max(0, Number(cols[9]) || 0),
        minimumStock: Math.max(0, Number(cols[10]) || 0),
        status: (cols[11] === "Inactive" ? "Inactive" : "Active") as LensStatus,
      };
    });

    const validCount = parsed.filter((p) => p.variantSku).length;
    importVariants(lens.id, parsed);
    setCsvFeedback(`Processed ${validCount} variant rows from ${file.name} (duplicate SKUs skipped).`);
    e.target.value = "";
  };

  return (
    <Box>
      {/* Toolbar */}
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
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.2, flex: 1 }}>
          <TextField
            size="small"
            placeholder="Search SKU, barcode, SPH, CYL..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ minWidth: 220 }}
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
          <TextField
            select
            size="small"
            label="Power Filter"
            value={powerFilter}
            onChange={(e) => setPowerFilter(e.target.value)}
            sx={{ minWidth: 135 }}
          >
            <MenuItem value="All">All Powers</MenuItem>
            <MenuItem value="Minus">Minus SPH (-)</MenuItem>
            <MenuItem value="Plus">Plus SPH (+)</MenuItem>
            <MenuItem value="Plano">Plano (0.00)</MenuItem>
            <MenuItem value="With CYL">With CYL</MenuItem>
          </TextField>
          <TextField
            select
            size="small"
            label="Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            sx={{ minWidth: 120 }}
          >
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
          </TextField>
        </Box>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          <Button
            size="small"
            variant="outlined"
            startIcon={<DownloadOutlined />}
            onClick={handleDownloadTemplate}
            sx={{ textTransform: "none", borderColor: COLORS.sidebar_border, color: COLORS.text_secondary }}
          >
            CSV Template
          </Button>
          <Button
            component="label"
            size="small"
            variant="outlined"
            startIcon={<UploadFileOutlined />}
            sx={{ textTransform: "none", borderColor: COLORS.primary, color: COLORS.primary }}
          >
            Import CSV
            <input hidden type="file" accept=".csv" onChange={handleCsvImport} />
          </Button>
          <Button
            size="small"
            variant="contained"
            startIcon={<AddRounded />}
            onClick={openAdd}
            sx={{
              textTransform: "none",
              backgroundColor: COLORS.primary,
              "&:hover": { backgroundColor: COLORS.primary_hover },
            }}
          >
            Add Variant
          </Button>
        </Box>
      </Box>

      {csvFeedback && (
        <Alert
          severity="success"
          onClose={() => setCsvFeedback("")}
          sx={{ mb: 2 }}
        >
          {csvFeedback}
        </Alert>
      )}

      {/* Variants Table */}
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
            "& .MuiTableCell-root": { px: 1 },
          }}
        >
          <TableHead>
            <TableRow sx={{ backgroundColor: COLORS.table_header_bg }}>
              <TableCell sx={{ width: "22%", fontWeight: 600, fontSize: "0.72rem" }}>VARIANT SKU</TableCell>
              <TableCell sx={{ width: "24%", fontWeight: 600, fontSize: "0.72rem" }}>POWER (SPH / CYL / AXIS / ADD)</TableCell>
              <TableCell align="center" sx={{ width: "8%", fontWeight: 600, fontSize: "0.72rem" }}>DIA</TableCell>
              <TableCell align="right" sx={{ width: "11%", fontWeight: 600, fontSize: "0.72rem" }}>SELLING</TableCell>
              <TableCell align="center" sx={{ width: "13%", fontWeight: 600, fontSize: "0.72rem" }}>STOCK</TableCell>
              <TableCell align="center" sx={{ width: "9%", fontWeight: 600, fontSize: "0.72rem" }}>STATUS</TableCell>
              <TableCell align="right" sx={{ width: "13%", fontWeight: 600, fontSize: "0.72rem" }}>ACTIONS</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredVariants.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 5 }}>
                  <Typography sx={{ fontSize: "0.85rem", color: COLORS.text_muted }}>
                    No variants added yet. Click &quot;Add Variant&quot; or &quot;Import CSV&quot; to manage power combinations.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredVariants.map((v) => {
                const st = deriveStockStatus(v.stockQuantity, v.minimumStock);
                return (
                  <TableRow key={v.id} hover>
                    <TableCell sx={{ overflow: "hidden", textOverflow: "ellipsis" }}>
                      <Typography sx={{ fontFamily: "monospace", fontSize: "0.77rem", fontWeight: 600 }} noWrap>
                        {v.variantSku}
                      </Typography>
                      {v.barcode && (
                        <Typography sx={{ fontSize: "0.68rem", color: COLORS.text_muted }} noWrap>
                          {v.barcode}
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.78rem" }}>
                      <strong>{formatPower(v.sph)}</strong> / {formatPower(v.cyl)}
                      {v.axis !== undefined ? ` × ${v.axis}°` : ""}
                      {v.add !== undefined ? ` • ADD ${formatPower(v.add)}` : ""}
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: "0.78rem" }}>{v.diameter} mm</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600, fontSize: "0.8rem" }}>
                      {formatCurrency(v.sellingPrice)}
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        size="small"
                        label={`${v.stockQuantity} / min ${v.minimumStock}`}
                        sx={{
                          fontSize: "0.7rem",
                          fontWeight: 600,
                          backgroundColor:
                            st === "In Stock"
                              ? "#ecfdf5"
                              : st === "Low Stock"
                              ? "#fffbeb"
                              : "#fef2f2",
                          color:
                            st === "In Stock"
                              ? "#047857"
                              : st === "Low Stock"
                              ? "#b45309"
                              : "#b91c1c",
                        }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        size="small"
                        label={v.status}
                        sx={{
                          fontSize: "0.7rem",
                          backgroundColor:
                            v.status === "Active" ? COLORS.active_bg : COLORS.hover_bg,
                          color:
                            v.status === "Active" ? COLORS.primary : COLORS.text_muted,
                        }}
                      />
                    </TableCell>
                    <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                      <Tooltip title="Stock Movement" arrow>
                        <IconButton size="small" onClick={() => onRecordStock(v.id)} sx={{ color: "#0891b2", p: 0.5 }}>
                          <SwapHorizRounded sx={{ fontSize: 17 }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Edit Variant" arrow>
                        <IconButton size="small" onClick={() => openEdit(v)} sx={{ p: 0.5 }}>
                          <EditOutlined sx={{ fontSize: 17 }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete Variant" arrow>
                        <IconButton
                          size="small"
                          onClick={() => deleteVariant(lens.id, v.id)}
                          sx={{ color: COLORS.error, p: 0.5 }}
                        >
                          <DeleteOutlineRounded sx={{ fontSize: 17 }} />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add/Edit Variant Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>
          {editingVariant ? "Edit Lens Variant" : "Add Lens Variant"}
        </DialogTitle>
        <DialogContent dividers>
          {formError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {formError}
            </Alert>
          )}
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                required
                fullWidth
                size="small"
                label="Variant SKU"
                value={variantSku}
                onChange={(e) => setVariantSku(e.target.value)}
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
            <Grid size={{ xs: 6, sm: 3 }}>
              <TextField
                fullWidth
                size="small"
                type="number"
                label="SPH"
                slotProps={{ htmlInput: { step: lens.powerConfig.sphStep } }}
                value={sph}
                onChange={(e) => setSph(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 3 }}>
              <TextField
                fullWidth
                size="small"
                type="number"
                label="CYL"
                slotProps={{ htmlInput: { step: lens.powerConfig.cylStep } }}
                value={cyl}
                onChange={(e) => setCyl(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 3 }}>
              <TextField
                fullWidth
                size="small"
                type="number"
                label="AXIS (°)"
                disabled={!lens.powerConfig.axisSupport}
                value={axis}
                onChange={(e) => setAxis(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 3 }}>
              <TextField
                fullWidth
                size="small"
                type="number"
                label="ADD"
                slotProps={{ htmlInput: { step: lens.powerConfig.addStep } }}
                value={add}
                onChange={(e) => setAdd(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 4 }}>
              <TextField
                fullWidth
                size="small"
                type="number"
                label="Diameter (mm)"
                value={diameter}
                onChange={(e) => setDiameter(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 4 }}>
              <TextField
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
                label="Stock Quantity"
                value={stockQuantity}
                onChange={(e) => setStockQuantity(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 4 }}>
              <TextField
                fullWidth
                size="small"
                type="number"
                label="Minimum Stock"
                value={minimumStock}
                onChange={(e) => setMinimumStock(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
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
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSave}
            sx={{ backgroundColor: COLORS.primary }}
          >
            {editingVariant ? "Update Variant" : "Add Variant"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default VariantManagementSection;
