"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  TextField,
  Button,
  IconButton,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Tooltip,
} from "@mui/material";
import {
  ArrowBackRounded,
  RefreshRounded,
  SearchRounded,
  AddRounded,
  DeleteOutlineRounded,
  QrCodeScannerRounded,
  CheckCircleRounded,
  Inventory2Outlined,
} from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import { GrnFormData, EntryMode, GrnItem } from "./types";
import { SAMPLE_BARCODE_CATALOGUE } from "./initialData";
import GrnSummaryHeader from "./GrnSummaryHeader";

interface Step3SelectGrnProps {
  formData: GrnFormData;
  onUpdate: (updated: Partial<GrnFormData>) => void;
  onBack: () => void;
  onSaveAndNext: () => void;
}

export default function Step3SelectGrn({
  formData,
  onUpdate,
  onBack,
  onSaveAndNext,
}: Step3SelectGrnProps) {
  const [barcodeInput, setBarcodeInput] = useState("");
  const [searchDialogOpen, setSearchDialogOpen] = useState(false);
  const [barcodeSearchTerm, setBarcodeSearchTerm] = useState("");
  const [inputError, setInputError] = useState("");

  const handleAddBarcode = (codeToAdd?: string) => {
    const code = (codeToAdd || barcodeInput).trim();
    if (!code) {
      setInputError("Please enter or scan a barcode");
      return;
    }

    setInputError("");

    // Check if item already exists in list
    const existingIndex = formData.items.findIndex((item) => item.barcode === code);
    if (existingIndex > -1) {
      const updatedItems = [...formData.items];
      updatedItems[existingIndex].quantity += 1;
      updatedItems[existingIndex].total =
        updatedItems[existingIndex].quantity * updatedItems[existingIndex].rate;
      onUpdate({ items: updatedItems });
      setBarcodeInput("");
      return;
    }

    // Check if in catalogue
    const foundInCatalogue = SAMPLE_BARCODE_CATALOGUE.find((c) => c.barcode === code);

    const newItem: GrnItem = foundInCatalogue
      ? {
          id: `item-${Date.now()}-${Math.random()}`,
          barcode: foundInCatalogue.barcode,
          sku: foundInCatalogue.sku,
          productName: foundInCatalogue.productName,
          category: foundInCatalogue.category,
          quantity: 1,
          rate: foundInCatalogue.rate,
          taxPercent: foundInCatalogue.taxPercent,
          total: foundInCatalogue.rate,
        }
      : {
          id: `item-${Date.now()}-${Math.random()}`,
          barcode: code,
          sku: `SKU-${code.slice(-6)}`,
          productName: `${formData.productType} Item (${code})`,
          category: formData.productType,
          quantity: 1,
          rate: 1500,
          taxPercent: 12,
          total: 1500,
        };

    onUpdate({ items: [newItem, ...formData.items] });
    setBarcodeInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddBarcode();
    }
  };

  const handleRemoveItem = (id: string) => {
    onUpdate({ items: formData.items.filter((item) => item.id !== id) });
  };

  const handleUpdateQuantity = (id: string, newQty: number) => {
    if (newQty < 1) return;
    const updated = formData.items.map((item) =>
      item.id === id
        ? { ...item, quantity: newQty, total: newQty * item.rate }
        : item
    );
    onUpdate({ items: updated });
  };

  const handleRefresh = () => {
    setBarcodeInput("");
    setInputError("");
  };

  // Calculations
  const totalQuantity = formData.items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = formData.items.reduce((sum, item) => sum + item.total, 0);

  const filteredCatalogue = SAMPLE_BARCODE_CATALOGUE.filter(
    (item) =>
      item.barcode.includes(barcodeSearchTerm) ||
      item.productName.toLowerCase().includes(barcodeSearchTerm.toLowerCase()) ||
      item.sku.toLowerCase().includes(barcodeSearchTerm.toLowerCase())
  );

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
      {/* Header bar: Step 3: Select GRN, Back button, and Refresh button */}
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
          Step 3: Select GRN
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Button
            variant="text"
            startIcon={<ArrowBackRounded sx={{ fontSize: 18 }} />}
            onClick={onBack}
            sx={{
              color: COLORS.text_secondary,
              textTransform: "none",
              fontWeight: 600,
              fontSize: "0.85rem",
              borderRadius: "8px",
              px: 1.5,
              "&:hover": {
                backgroundColor: COLORS.search_bg,
                color: COLORS.text_primary,
              },
            }}
          >
            Back
          </Button>

          <Button
            variant="contained"
            startIcon={<RefreshRounded sx={{ fontSize: 18 }} />}
            onClick={handleRefresh}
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
            Refresh
          </Button>
        </Box>
      </Box>

      {/* Summary Header */}
      <GrnSummaryHeader formData={formData} />

      {/* Entry Mode Radio Buttons (Centered) */}
      <Box sx={{ display: "flex", justifyContent: "center", my: 1.5 }}>
        <RadioGroup
          row
          value={formData.entryMode}
          onChange={(e) => onUpdate({ entryMode: e.target.value as EntryMode })}
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: { xs: 2, sm: 4 },
          }}
        >
          <FormControlLabel
            value="Combined Entry"
            control={
              <Radio
                size="small"
                sx={{
                  color: COLORS.sidebar_border,
                  "&.Mui-checked": { color: COLORS.primary },
                }}
              />
            }
            label={
              <Typography
                sx={{
                  fontSize: "0.875rem",
                  color:
                    formData.entryMode === "Combined Entry"
                      ? COLORS.text_primary
                      : COLORS.text_secondary,
                  fontWeight: formData.entryMode === "Combined Entry" ? 600 : 400,
                }}
              >
                Combined Entry
              </Typography>
            }
          />
          <FormControlLabel
            value="Separate Entry"
            control={
              <Radio
                size="small"
                sx={{
                  color: COLORS.sidebar_border,
                  "&.Mui-checked": { color: COLORS.primary },
                }}
              />
            }
            label={
              <Typography
                sx={{
                  fontSize: "0.875rem",
                  color:
                    formData.entryMode === "Separate Entry"
                      ? COLORS.text_primary
                      : COLORS.text_secondary,
                  fontWeight: formData.entryMode === "Separate Entry" ? 600 : 400,
                }}
              >
                Separate Entry
              </Typography>
            }
          />
          <FormControlLabel
            value="Bulk Process"
            control={
              <Radio
                size="small"
                sx={{
                  color: COLORS.sidebar_border,
                  "&.Mui-checked": { color: COLORS.primary },
                }}
              />
            }
            label={
              <Typography
                sx={{
                  fontSize: "0.875rem",
                  color:
                    formData.entryMode === "Bulk Process"
                      ? COLORS.text_primary
                      : COLORS.text_secondary,
                  fontWeight: formData.entryMode === "Bulk Process" ? 600 : 400,
                }}
              >
                Bulk Process
              </Typography>
            }
          />
        </RadioGroup>
      </Box>

      {/* Enter Barcode Row */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          mt: 1,
          flexWrap: { xs: "wrap", sm: "nowrap" },
        }}
      >
        <Typography
          sx={{
            fontSize: "0.875rem",
            fontWeight: 600,
            color: COLORS.text_primary,
            whiteSpace: "nowrap",
            minWidth: 105,
          }}
        >
          Enter Barcode
        </Typography>

        <TextField
          fullWidth
          size="small"
          placeholder="Scan or enter barcode..."
          value={barcodeInput}
          onChange={(e) => {
            setBarcodeInput(e.target.value);
            if (inputError) setInputError("");
          }}
          onKeyDown={handleKeyDown}
          error={!!inputError}
          helperText={inputError}
          slotProps={{
            input: {
              startAdornment: (
                <QrCodeScannerRounded
                  sx={{ color: COLORS.text_dim, fontSize: 20, mr: 1 }}
                />
              ),
            },
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "8px",
              fontSize: "0.875rem",
              backgroundColor: COLORS.white,
              "& fieldset": {
                borderColor: COLORS.primary,
                borderWidth: "1.5px",
              },
              "&:hover fieldset": {
                borderColor: COLORS.primary,
              },
              "&.Mui-focused fieldset": {
                borderColor: COLORS.primary,
                borderWidth: "2px",
              },
            },
          }}
        />

        <Button
          variant="contained"
          onClick={() => handleAddBarcode()}
          sx={{
            backgroundColor: COLORS.primary,
            color: COLORS.white,
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.875rem",
            borderRadius: "8px",
            px: 3,
            py: 0.9,
            minWidth: 70,
            boxShadow: `0 2px 8px ${COLORS.primary_glow}`,
            "&:hover": {
              backgroundColor: COLORS.primary_hover,
            },
          }}
        >
          Add
        </Button>

        <Button
          variant="outlined"
          startIcon={<SearchRounded sx={{ fontSize: 18 }} />}
          onClick={() => setSearchDialogOpen(true)}
          sx={{
            borderColor: COLORS.sidebar_border,
            color: COLORS.text_secondary,
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.875rem",
            borderRadius: "8px",
            px: 2.5,
            py: 0.9,
            backgroundColor: COLORS.search_bg,
            "&:hover": {
              borderColor: COLORS.primary,
              backgroundColor: COLORS.white,
            },
          }}
        >
          Search
        </Button>
      </Box>

      {/* GRN Scanned Items Table */}
      <Box
        sx={{
          mt: 3,
          border: `1px solid ${COLORS.sidebar_border}`,
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <Table size="small">
          <TableHead sx={{ backgroundColor: COLORS.table_header_bg }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, color: COLORS.table_header_text, fontSize: "0.8rem", width: 60 }}>
                #
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: COLORS.table_header_text, fontSize: "0.8rem" }}>
                Barcode
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: COLORS.table_header_text, fontSize: "0.8rem" }}>
                Product / Description
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: COLORS.table_header_text, fontSize: "0.8rem" }}>
                Category
              </TableCell>
              <TableCell align="center" sx={{ fontWeight: 600, color: COLORS.table_header_text, fontSize: "0.8rem", width: 120 }}>
                Qty
              </TableCell>
              <TableCell align="right" sx={{ fontWeight: 600, color: COLORS.table_header_text, fontSize: "0.8rem" }}>
                Unit Rate (₹)
              </TableCell>
              <TableCell align="right" sx={{ fontWeight: 600, color: COLORS.table_header_text, fontSize: "0.8rem" }}>
                Total (₹)
              </TableCell>
              <TableCell align="center" sx={{ fontWeight: 600, color: COLORS.table_header_text, fontSize: "0.8rem", width: 80 }}>
                Action
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {formData.items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
                  <Inventory2Outlined sx={{ fontSize: 40, color: COLORS.text_dim, mb: 1 }} />
                  <Typography sx={{ color: COLORS.text_muted, fontSize: "0.9rem", fontWeight: 500 }}>
                    No items added to this GRN yet.
                  </Typography>
                  <Typography sx={{ color: COLORS.text_dim, fontSize: "0.8rem" }}>
                    Scan or enter a barcode above or click "Search" to select from inventory.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              formData.items.map((item, index) => (
                <TableRow
                  key={item.id}
                  hover
                  sx={{
                    "&:hover": { backgroundColor: COLORS.table_row_hover },
                    borderBottom: `1px solid ${COLORS.table_row_border}`,
                  }}
                >
                  <TableCell sx={{ fontSize: "0.85rem", color: COLORS.text_secondary }}>
                    {index + 1}
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.85rem", fontWeight: 600, color: COLORS.text_primary }}>
                    {item.barcode}
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontSize: "0.85rem", fontWeight: 600, color: COLORS.text_primary }}>
                      {item.productName}
                    </Typography>
                    <Typography sx={{ fontSize: "0.75rem", color: COLORS.text_muted }}>
                      SKU: {item.sku}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={item.category}
                      size="small"
                      sx={{
                        backgroundColor: COLORS.search_bg,
                        color: COLORS.text_secondary,
                        fontSize: "0.75rem",
                        height: 22,
                      }}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0.8 }}>
                      <Button
                        size="small"
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        sx={{ minWidth: 24, height: 24, p: 0, borderRadius: "4px" }}
                      >
                        -
                      </Button>
                      <Typography sx={{ fontSize: "0.85rem", fontWeight: 600, minWidth: 20, textAlign: "center" }}>
                        {item.quantity}
                      </Typography>
                      <Button
                        size="small"
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        sx={{ minWidth: 24, height: 24, p: 0, borderRadius: "4px" }}
                      >
                        +
                      </Button>
                    </Box>
                  </TableCell>
                  <TableCell align="right" sx={{ fontSize: "0.85rem", color: COLORS.text_primary }}>
                    ₹{item.rate.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell align="right" sx={{ fontSize: "0.85rem", fontWeight: 600, color: COLORS.text_primary }}>
                    ₹{item.total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell align="center">
                    <Tooltip title="Remove item">
                      <IconButton
                        size="small"
                        onClick={() => handleRemoveItem(item.id)}
                        sx={{
                          color: COLORS.error,
                          "&:hover": { backgroundColor: COLORS.error_bg_hover },
                        }}
                      >
                        <DeleteOutlineRounded sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Box>

      {/* Summary Footer Bar (if items exist) */}
      {formData.items.length > 0 && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: 4,
            px: 2,
            py: 1.5,
            borderRadius: "8px",
            backgroundColor: COLORS.search_bg,
            border: `1px solid ${COLORS.sidebar_border}`,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography sx={{ fontSize: "0.85rem", color: COLORS.text_muted }}>
              Total Quantity:
            </Typography>
            <Typography sx={{ fontSize: "0.95rem", fontWeight: 700, color: COLORS.text_primary }}>
              {totalQuantity}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography sx={{ fontSize: "0.85rem", color: COLORS.text_muted }}>
              Total Value:
            </Typography>
            <Typography sx={{ fontSize: "1.05rem", fontWeight: 700, color: COLORS.primary }}>
              ₹{totalAmount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </Typography>
          </Box>
        </Box>
      )}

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
          onClick={onSaveAndNext}
          startIcon={<CheckCircleRounded sx={{ fontSize: 18 }} />}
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
          Save & Next
        </Button>
      </Box>

      {/* Barcode Search Dialog */}
      <Dialog
        open={searchDialogOpen}
        onClose={() => setSearchDialogOpen(false)}
        maxWidth="md"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: "14px",
              p: 1.5,
            },
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, color: COLORS.text_primary, pb: 1 }}>
          Lookup & Select Product Barcode
        </DialogTitle>
        <DialogContent sx={{ pt: 1 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Search by barcode, product name, or SKU..."
            value={barcodeSearchTerm}
            onChange={(e) => setBarcodeSearchTerm(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <SearchRounded sx={{ color: COLORS.text_dim, fontSize: 20, mr: 1 }} />
                ),
              },
            }}
            sx={{ mb: 2 }}
          />
          <Table size="small">
            <TableHead sx={{ backgroundColor: COLORS.table_header_bg }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 600, fontSize: "0.78rem" }}>Barcode</TableCell>
                <TableCell sx={{ fontWeight: 600, fontSize: "0.78rem" }}>Product</TableCell>
                <TableCell sx={{ fontWeight: 600, fontSize: "0.78rem" }}>SKU</TableCell>
                <TableCell sx={{ fontWeight: 600, fontSize: "0.78rem" }}>Rate (₹)</TableCell>
                <TableCell align="center" sx={{ fontWeight: 600, fontSize: "0.78rem" }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredCatalogue.map((catItem) => (
                <TableRow key={catItem.barcode} hover>
                  <TableCell sx={{ fontWeight: 600, fontSize: "0.85rem" }}>
                    {catItem.barcode}
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.85rem" }}>{catItem.productName}</TableCell>
                  <TableCell sx={{ fontSize: "0.82rem", color: COLORS.text_muted }}>
                    {catItem.sku}
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.85rem" }}>
                    ₹{catItem.rate.toLocaleString("en-IN")}
                  </TableCell>
                  <TableCell align="center">
                    <Button
                      size="small"
                      variant="contained"
                      onClick={() => {
                        handleAddBarcode(catItem.barcode);
                        setSearchDialogOpen(false);
                      }}
                      sx={{
                        textTransform: "none",
                        fontSize: "0.78rem",
                        borderRadius: "6px",
                        backgroundColor: COLORS.primary,
                      }}
                    >
                      Select
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setSearchDialogOpen(false)}
            sx={{ color: COLORS.text_secondary, textTransform: "none" }}
          >
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
