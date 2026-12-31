"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Wrapper from "@/layouts/components/Wrapper";
import {
  Box,
  Card,
  Typography,
  Button,
  Grid,
  Chip,
  IconButton,
  Tabs,
  Tab,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import {
  ArrowBackRounded,
  EditOutlined,
  SwapHorizRounded,
  DescriptionOutlined,
} from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import {
  deriveStockStatus,
  formatCurrency,
  formatPower,
} from "./types";
import { useLensStore } from "./useLensStore";
import VariantManagementSection from "./VariantManagementSection";
import StockMovementModal from "./StockMovementModal";

interface LensDetailsViewProps {
  lensId: string;
}

const InfoRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "space-between",
      py: 0.9,
      borderBottom: `1px solid ${COLORS.table_row_border}`,
      gap: 2,
    }}
  >
    <Typography sx={{ fontSize: "0.82rem", color: COLORS.text_muted }}>
      {label}
    </Typography>
    <Typography
      sx={{
        fontSize: "0.83rem",
        fontWeight: 600,
        color: COLORS.text_primary,
        textAlign: "right",
      }}
    >
      {value || "—"}
    </Typography>
  </Box>
);

const LensDetailsView = ({ lensId }: LensDetailsViewProps) => {
  const router = useRouter();
  const { lenses, suppliers } = useLensStore();
  const lens = lenses.find((l) => l.id === lensId);

  const [tab, setTab] = useState(0);
  const [stockOpen, setStockOpen] = useState(false);
  const [stockVariantId, setStockVariantId] = useState<string | undefined>(
    undefined
  );

  if (!lens) {
    return (
      <Wrapper>
        <Card
          elevation={0}
          sx={{
            maxWidth: 700,
            mx: "auto",
            p: 4,
            textAlign: "center",
            borderRadius: "14px",
            border: `1px solid ${COLORS.sidebar_border}`,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
            Lens Not Found
          </Typography>
          <Typography sx={{ fontSize: "0.875rem", color: COLORS.text_muted, mb: 3 }}>
            This lens record does not exist in the current local session.
          </Typography>
          <Button
            variant="contained"
            onClick={() =>
              router.push("/dashboard/product-master/contact-lens-master")
            }
            sx={{ textTransform: "none", backgroundColor: COLORS.primary }}
          >
            Back to Lens Management
          </Button>
        </Card>
      </Wrapper>
    );
  }

  const supplier = suppliers.find((s) => s.id === lens.inventory.supplierId);
  const stockStatus = deriveStockStatus(
    lens.inventory.availableStock,
    lens.inventory.minimumStockLevel
  );

  const taxablePrice =
    lens.pricing.sellingPrice * (1 - lens.pricing.discount / 100) +
    lens.pricing.additionalCharges;
  const gstAmount = (taxablePrice * lens.pricing.gstRate) / 100;
  const netCustomerPrice = taxablePrice + gstAmount;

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
            mb: 3,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <IconButton
              onClick={() =>
                router.push("/dashboard/product-master/contact-lens-master")
              }
              sx={{
                border: `1px solid ${COLORS.sidebar_border}`,
                backgroundColor: COLORS.white,
              }}
            >
              <ArrowBackRounded fontSize="small" />
            </IconButton>
            <Box
              component="img"
              src={lens.imageUrl}
              alt={lens.name}
              sx={{
                width: 60,
                height: 60,
                borderRadius: "12px",
                objectFit: "cover",
                border: `1px solid ${COLORS.sidebar_border}`,
                backgroundColor: COLORS.white,
              }}
            />
            <Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
                <Typography variant="h5" sx={{ fontWeight: 700, color: COLORS.text_primary }}>
                  {lens.name}
                </Typography>
                <Chip
                  size="small"
                  label={lens.status}
                  sx={{
                    fontWeight: 600,
                    backgroundColor:
                      lens.status === "Active" ? COLORS.active_bg : COLORS.hover_bg,
                    color:
                      lens.status === "Active" ? COLORS.primary : COLORS.text_muted,
                  }}
                />
                <Chip
                  size="small"
                  label={`${stockStatus}: ${lens.inventory.availableStock} ${lens.inventory.stockUnit}`}
                  sx={{
                    fontWeight: 600,
                    backgroundColor:
                      stockStatus === "In Stock"
                        ? "#ecfdf5"
                        : stockStatus === "Low Stock"
                        ? "#fffbeb"
                        : "#fef2f2",
                    color:
                      stockStatus === "In Stock"
                        ? "#047857"
                        : stockStatus === "Low Stock"
                        ? "#b45309"
                        : "#b91c1c",
                  }}
                />
              </Box>
              <Typography sx={{ fontSize: "0.82rem", color: COLORS.text_muted, mt: 0.3 }}>
                SKU: <strong>{lens.sku}</strong> • {lens.brandName} • {lens.category} • {lens.lensType}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: "flex", gap: 1.5 }}>
            <Button
              variant="outlined"
              startIcon={<SwapHorizRounded />}
              onClick={() => {
                setStockVariantId(undefined);
                setStockOpen(true);
              }}
              sx={{
                textTransform: "none",
                borderRadius: "10px",
                borderColor: COLORS.primary,
                color: COLORS.primary,
              }}
            >
              Stock Movement
            </Button>
            <Button
              variant="contained"
              startIcon={<EditOutlined />}
              onClick={() =>
                router.push(
                  `/dashboard/product-master/contact-lens-master/edit?id=${lens.id}`
                )
              }
              sx={{
                textTransform: "none",
                borderRadius: "10px",
                backgroundColor: COLORS.primary,
                "&:hover": { backgroundColor: COLORS.primary_hover },
              }}
            >
              Edit Lens
            </Button>
          </Box>
        </Box>

        {/* Tabs Card */}
        <Card
          elevation={0}
          sx={{
            borderRadius: "14px",
            backgroundColor: COLORS.white,
            border: `1px solid ${COLORS.sidebar_border}`,
            boxShadow: `0 2px 12px ${COLORS.sidebar_shadow}`,
          }}
        >
          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v)}
            sx={{
              px: 2,
              borderBottom: `1px solid ${COLORS.sidebar_border}`,
              "& .MuiTab-root": { textTransform: "none", fontWeight: 600 },
            }}
          >
            <Tab label="Overview & Specifications" />
            <Tab label={`Variants (${lens.variants.length})`} />
            <Tab label={`Stock Movements (${lens.transactions.length})`} />
            <Tab label="Purchase & Sales History" />
          </Tabs>

          <Box sx={{ p: { xs: 2, md: 3 } }}>
            {/* TAB 0: OVERVIEW */}
            {tab === 0 && (
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", mb: 1.5 }}>
                    General &amp; Technical Specifications
                  </Typography>
                  <InfoRow label="Model / Series" value={lens.modelSeries} />
                  <InfoRow label="Barcode" value={lens.barcode} />
                  <InfoRow label="Material" value={lens.material} />
                  <InfoRow label="Lens Index" value={lens.index} />
                  <InfoRow label="Design" value={lens.design} />
                  <InfoRow label="Colour" value={lens.colour} />
                  <InfoRow label="Diameter" value={`${lens.diameter} mm`} />
                  <InfoRow label="Base Curve" value={lens.baseCurve} />
                  <InfoRow label="UV Protection" value={lens.uvProtection} />
                  <InfoRow label="Manufacturer" value={lens.manufacturer} />
                  <InfoRow label="Country of Origin" value={lens.countryOfOrigin} />

                  <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", mt: 3, mb: 1 }}>
                    Description
                  </Typography>
                  <Typography sx={{ fontSize: "0.85rem", color: COLORS.text_secondary, lineHeight: 1.6 }}>
                    {lens.description || "No description provided."}
                  </Typography>

                  <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", mt: 3, mb: 1 }}>
                    Available Coatings
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                    {lens.coatings.map((c) => (
                      <Chip
                        key={c}
                        label={c}
                        size="small"
                        sx={{
                          backgroundColor: COLORS.active_bg,
                          color: COLORS.primary,
                          fontWeight: 500,
                        }}
                      />
                    ))}
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", mb: 1.5 }}>
                    Power Configuration (Model Spec)
                  </Typography>
                  <InfoRow
                    label="SPH Range"
                    value={`${formatPower(lens.powerConfig.sphMin)} to ${formatPower(lens.powerConfig.sphMax)} (step ${lens.powerConfig.sphStep.toFixed(2)})`}
                  />
                  <InfoRow
                    label="CYL Range"
                    value={`${formatPower(lens.powerConfig.cylMin)} to ${formatPower(lens.powerConfig.cylMax)} (step ${lens.powerConfig.cylStep.toFixed(2)})`}
                  />
                  <InfoRow
                    label="ADD Range"
                    value={
                      lens.powerConfig.addMax > lens.powerConfig.addMin
                        ? `${formatPower(lens.powerConfig.addMin)} to ${formatPower(lens.powerConfig.addMax)} (step ${lens.powerConfig.addStep.toFixed(2)})`
                        : "Not Applicable"
                    }
                  />
                  <InfoRow
                    label="Axis Support"
                    value={lens.powerConfig.axisSupport ? "Supported (0°–180°)" : "No"}
                  />
                  <InfoRow
                    label="Prism Support"
                    value={lens.powerConfig.prismSupport ? "Supported" : "No"}
                  />

                  <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", mt: 3, mb: 1.5 }}>
                    Pricing Breakdown
                  </Typography>
                  <InfoRow label="Purchase Price" value={formatCurrency(lens.pricing.purchasePrice)} />
                  <InfoRow label="Wholesale Price" value={formatCurrency(lens.pricing.wholesalePrice)} />
                  <InfoRow label="Selling Price" value={formatCurrency(lens.pricing.sellingPrice)} />
                  <InfoRow label="MRP" value={formatCurrency(lens.pricing.mrp)} />
                  <InfoRow label="Discount" value={`${lens.pricing.discount}%`} />
                  <InfoRow label="GST Rate" value={`${lens.pricing.gstRate}% (${formatCurrency(gstAmount)})`} />
                  <InfoRow label="Additional Charges" value={formatCurrency(lens.pricing.additionalCharges)} />
                  <InfoRow
                    label="Net Customer Price"
                    value={
                      <Box component="span" sx={{ color: COLORS.primary }}>
                        {formatCurrency(netCustomerPrice)}
                      </Box>
                    }
                  />

                  <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", mt: 3, mb: 1.5 }}>
                    Inventory &amp; Supplier
                  </Typography>
                  <InfoRow label="Available Stock" value={`${lens.inventory.availableStock} ${lens.inventory.stockUnit}`} />
                  <InfoRow label="Min / Reorder Level" value={`${lens.inventory.minimumStockLevel} / ${lens.inventory.reorderLevel}`} />
                  <InfoRow label="Warehouse / Store" value={lens.inventory.warehouseLocation} />
                  <InfoRow label="Batch Number" value={lens.inventory.batchNumber} />
                  <InfoRow label="Supplier" value={supplier?.name || "—"} />
                  {supplier && (
                    <>
                      <InfoRow label="Contact" value={`${supplier.contactPerson} • ${supplier.phone}`} />
                      <InfoRow label="Supplier GST" value={supplier.gstNumber} />
                    </>
                  )}
                </Grid>

                {/* Documents */}
                {lens.documents.length > 0 && (
                  <Grid size={{ xs: 12 }}>
                    <Divider sx={{ my: 1 }} />
                    <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", mt: 2, mb: 1.5 }}>
                      Documents
                    </Typography>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
                      {lens.documents.map((doc) => (
                        <Paper
                          key={doc.id}
                          variant="outlined"
                          sx={{ p: 1.5, display: "flex", alignItems: "center", gap: 1.2, borderRadius: "10px" }}
                        >
                          <DescriptionOutlined sx={{ color: COLORS.primary }} />
                          <Box>
                            <Typography sx={{ fontSize: "0.82rem", fontWeight: 600 }}>
                              {doc.name}
                            </Typography>
                            <Typography sx={{ fontSize: "0.72rem", color: COLORS.text_muted }}>
                              {doc.type} • {doc.size} • {doc.uploadedAt}
                            </Typography>
                          </Box>
                        </Paper>
                      ))}
                    </Box>
                  </Grid>
                )}
              </Grid>
            )}

            {/* TAB 1: VARIANTS */}
            {tab === 1 && (
              <VariantManagementSection
                lens={lens}
                onRecordStock={(variantId) => {
                  setStockVariantId(variantId);
                  setStockOpen(true);
                }}
              />
            )}

            {/* TAB 2: STOCK MOVEMENTS */}
            {tab === 2 && (
              <Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                  <Typography sx={{ fontSize: "0.875rem", color: COLORS.text_muted }}>
                    Every inventory change generates an immutable audit transaction record.
                  </Typography>
                  <Button
                    size="small"
                    variant="contained"
                    startIcon={<SwapHorizRounded />}
                    onClick={() => {
                      setStockVariantId(undefined);
                      setStockOpen(true);
                    }}
                    sx={{ textTransform: "none", backgroundColor: COLORS.primary }}
                  >
                    Record Movement
                  </Button>
                </Box>
                <TableContainer component={Paper} elevation={0} sx={{ border: `1px solid ${COLORS.table_border}`, borderRadius: "12px", overflowX: "hidden" }}>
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
                        <TableCell sx={{ width: "14%", fontWeight: 600, fontSize: "0.72rem" }}>DATE</TableCell>
                        <TableCell sx={{ width: "17%", fontWeight: 600, fontSize: "0.72rem" }}>TYPE</TableCell>
                        <TableCell sx={{ width: "16%", fontWeight: 600, fontSize: "0.72rem" }}>VARIANT</TableCell>
                        <TableCell align="center" sx={{ width: "9%", fontWeight: 600, fontSize: "0.72rem" }}>CHANGE</TableCell>
                        <TableCell align="center" sx={{ width: "11%", fontWeight: 600, fontSize: "0.72rem" }}>PREV → NEW</TableCell>
                        <TableCell sx={{ width: "13%", fontWeight: 600, fontSize: "0.72rem" }}>REF</TableCell>
                        <TableCell sx={{ width: "20%", fontWeight: 600, fontSize: "0.72rem" }}>NOTES</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {lens.transactions.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={7} align="center" sx={{ py: 5, color: COLORS.text_muted }}>
                            No stock movements recorded yet.
                          </TableCell>
                        </TableRow>
                      ) : (
                        lens.transactions.map((tx) => (
                          <TableRow key={tx.id} hover>
                            <TableCell sx={{ fontSize: "0.75rem" }}>
                              {tx.createdAt}
                            </TableCell>
                            <TableCell>
                              <Chip size="small" label={tx.type} sx={{ fontSize: "0.68rem", maxWidth: "100%" }} />
                            </TableCell>
                            <TableCell sx={{ fontFamily: "monospace", fontSize: "0.73rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                              {tx.variantSku || "Base Lens"}
                            </TableCell>
                            <TableCell
                              align="center"
                              sx={{
                                fontWeight: 700,
                                fontSize: "0.8rem",
                                color: tx.quantity >= 0 ? "#059669" : COLORS.error,
                              }}
                            >
                              {tx.quantity > 0 ? `+${tx.quantity}` : tx.quantity}
                            </TableCell>
                            <TableCell align="center" sx={{ fontSize: "0.78rem" }}>
                              {tx.previousStock} → <strong>{tx.newStock}</strong>
                            </TableCell>
                            <TableCell sx={{ fontSize: "0.75rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                              {tx.referenceNo}
                            </TableCell>
                            <TableCell sx={{ fontSize: "0.75rem", color: COLORS.text_muted }}>
                              {tx.notes}
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            )}

            {/* TAB 3: PURCHASE & SALES HISTORY */}
            {tab === 3 && (
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, lg: 6 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", mb: 1.5 }}>
                    Purchase History
                  </Typography>
                  <TableContainer component={Paper} elevation={0} sx={{ border: `1px solid ${COLORS.table_border}`, borderRadius: "12px" }}>
                    <Table size="small">
                      <TableHead>
                        <TableRow sx={{ backgroundColor: COLORS.table_header_bg }}>
                          <TableCell sx={{ fontWeight: 600, fontSize: "0.72rem" }}>PO NO.</TableCell>
                          <TableCell sx={{ fontWeight: 600, fontSize: "0.72rem" }}>SUPPLIER</TableCell>
                          <TableCell sx={{ fontWeight: 600, fontSize: "0.72rem" }}>DATE</TableCell>
                          <TableCell align="center" sx={{ fontWeight: 600, fontSize: "0.72rem" }}>QTY</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 600, fontSize: "0.72rem" }}>TOTAL</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {lens.purchaseHistory.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={5} align="center" sx={{ py: 4, color: COLORS.text_muted }}>
                              No purchase records yet.
                            </TableCell>
                          </TableRow>
                        ) : (
                          lens.purchaseHistory.map((p) => (
                            <TableRow key={p.id}>
                              <TableCell sx={{ fontWeight: 600, fontSize: "0.78rem" }}>{p.poNumber}</TableCell>
                              <TableCell sx={{ fontSize: "0.78rem" }}>{p.supplierName}</TableCell>
                              <TableCell sx={{ fontSize: "0.78rem" }}>{p.date}</TableCell>
                              <TableCell align="center">{p.quantity}</TableCell>
                              <TableCell align="right" sx={{ fontWeight: 600 }}>
                                {formatCurrency(p.totalAmount)}
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>

                <Grid size={{ xs: 12, lg: 6 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", mb: 1.5 }}>
                    Sales History
                  </Typography>
                  <TableContainer component={Paper} elevation={0} sx={{ border: `1px solid ${COLORS.table_border}`, borderRadius: "12px" }}>
                    <Table size="small">
                      <TableHead>
                        <TableRow sx={{ backgroundColor: COLORS.table_header_bg }}>
                          <TableCell sx={{ fontWeight: 600, fontSize: "0.72rem" }}>INVOICE</TableCell>
                          <TableCell sx={{ fontWeight: 600, fontSize: "0.72rem" }}>CUSTOMER</TableCell>
                          <TableCell sx={{ fontWeight: 600, fontSize: "0.72rem" }}>DATE</TableCell>
                          <TableCell align="center" sx={{ fontWeight: 600, fontSize: "0.72rem" }}>QTY</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 600, fontSize: "0.72rem" }}>TOTAL</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {lens.salesHistory.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={5} align="center" sx={{ py: 4, color: COLORS.text_muted }}>
                              No sales records yet.
                            </TableCell>
                          </TableRow>
                        ) : (
                          lens.salesHistory.map((s) => (
                            <TableRow key={s.id}>
                              <TableCell sx={{ fontWeight: 600, fontSize: "0.78rem" }}>{s.invoiceNo}</TableCell>
                              <TableCell sx={{ fontSize: "0.78rem" }}>{s.customerName}</TableCell>
                              <TableCell sx={{ fontSize: "0.78rem" }}>{s.date}</TableCell>
                              <TableCell align="center">{s.quantity}</TableCell>
                              <TableCell align="right" sx={{ fontWeight: 600 }}>
                                {formatCurrency(s.totalAmount)}
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
              </Grid>
            )}
          </Box>
        </Card>

        <StockMovementModal
          open={stockOpen}
          onClose={() => setStockOpen(false)}
          lens={lens}
          defaultVariantId={stockVariantId}
        />
      </Box>
    </Wrapper>
  );
};

export default LensDetailsView;
