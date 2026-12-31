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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import { ArrowBackRounded, EditOutlined } from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import { formatINR } from "./frameTypes";
import { useFrameStore } from "./useFrameStore";
import FrameVariantManager from "./FrameVariantManager";

const InfoRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "space-between",
      py: 0.85,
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

const FrameDetailsView = ({ frameId }: { frameId: string }) => {
  const router = useRouter();
  const { frames } = useFrameStore();
  const frame = frames.find((f) => f.id === frameId);
  const [tab, setTab] = useState(0);

  if (!frame) {
    return (
      <Wrapper>
        <Card sx={{ maxWidth: 640, mx: "auto", p: 4, textAlign: "center", borderRadius: "14px" }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Frame Not Found</Typography>
          <Typography sx={{ fontSize: "0.875rem", color: COLORS.text_muted, mb: 3 }}>
            This frame record does not exist in the current session.
          </Typography>
          <Button
            variant="contained"
            onClick={() => router.push("/dashboard/product-master/frame-master")}
            sx={{ textTransform: "none", backgroundColor: COLORS.primary }}
          >
            Back to Frame Master
          </Button>
        </Card>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <Box sx={{ maxWidth: 1350, mx: "auto", pb: 5 }}>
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
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
                <Typography variant="h5" sx={{ fontWeight: 700, color: COLORS.text_primary }}>
                  {frame.name}
                </Typography>
                <Chip
                  size="small"
                  label={frame.status ? "Active" : "Inactive"}
                  sx={{
                    fontWeight: 600,
                    backgroundColor: frame.status ? COLORS.active_bg : COLORS.hover_bg,
                    color: frame.status ? COLORS.primary : COLORS.text_muted,
                  }}
                />
                <Chip
                  size="small"
                  label={`${frame.availableStock} pcs in stock`}
                  sx={{
                    fontWeight: 600,
                    backgroundColor: frame.availableStock > 0 ? "#ecfdf5" : "#fef2f2",
                    color: frame.availableStock > 0 ? "#047857" : "#b91c1c",
                  }}
                />
              </Box>
              <Typography sx={{ fontSize: "0.82rem", color: COLORS.text_muted, mt: 0.25 }}>
                SKU: <strong>{frame.sku}</strong> • {frame.brand} • {frame.category}
              </Typography>
            </Box>
          </Box>

          <Button
            variant="contained"
            startIcon={<EditOutlined />}
            onClick={() =>
              router.push(`/dashboard/product-master/frame-master/edit?id=${frame.id}`)
            }
            sx={{
              textTransform: "none",
              borderRadius: "10px",
              backgroundColor: COLORS.primary,
              "&:hover": { backgroundColor: COLORS.primary_hover },
            }}
          >
            Edit Frame
          </Button>
        </Box>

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
            <Tab label={`Variants (${frame.variants.length})`} />
            <Tab label={`Inventory Logs (${frame.inventoryLogs.length})`} />
          </Tabs>

          <Box sx={{ p: { xs: 2, md: 3 } }}>
            {tab === 0 && (
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", mb: 1.5 }}>
                    Basic &amp; Specifications
                  </Typography>
                  <InfoRow label="Model Number" value={frame.modelNumber} />
                  <InfoRow label="Frame Type" value={frame.frameType} />
                  <InfoRow label="Frame Material" value={frame.material} />
                  <InfoRow label="Frame Shape" value={frame.shape} />
                  <InfoRow label="Frame Colour" value={frame.colour} />
                  <InfoRow label="Gender" value={frame.gender} />
                  <InfoRow label="Frame Size" value={frame.size} />
                  <InfoRow
                    label="Lens / Bridge / Temple"
                    value={`${frame.lensWidth} / ${frame.bridgeWidth} / ${frame.templeLength} mm`}
                  />
                  {frame.description && (
                    <Box sx={{ mt: 2 }}>
                      <Typography sx={{ fontWeight: 700, fontSize: "0.9rem", mb: 0.5 }}>
                        Description
                      </Typography>
                      <Typography sx={{ fontSize: "0.84rem", color: COLORS.text_secondary }}>
                        {frame.description}
                      </Typography>
                    </Box>
                  )}
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", mb: 1.5 }}>
                    Pricing &amp; Inventory
                  </Typography>
                  <InfoRow label="Purchase Price" value={formatINR(frame.purchasePrice)} />
                  <InfoRow label="Selling Price" value={formatINR(frame.sellingPrice)} />
                  <InfoRow label="MRP" value={formatINR(frame.mrp)} />
                  <InfoRow label="Wholesale Price" value={formatINR(frame.wholesalePrice)} />
                  <InfoRow label="GST Rate" value={`${frame.gstRate}%`} />
                  <InfoRow label="Opening Stock" value={`${frame.openingStock} pcs`} />
                  <InfoRow label="Available Stock" value={`${frame.availableStock} pcs`} />
                  <InfoRow label="Minimum Stock" value={`${frame.minimumStock} pcs`} />
                  <InfoRow label="Supplier" value={frame.supplier} />
                  <InfoRow label="Warehouse / Store" value={frame.warehouseLocation} />
                </Grid>
              </Grid>
            )}

            {tab === 1 && <FrameVariantManager frame={frame} />}

            {tab === 2 && (
              <TableContainer component={Paper} elevation={0} sx={{ border: `1px solid ${COLORS.table_border}`, borderRadius: "12px", overflowX: "hidden" }}>
                <Table
                  size="small"
                  sx={{ width: "100%", tableLayout: "fixed", "& .MuiTableCell-root": { px: 1.25 } }}
                >
                  <TableHead>
                    <TableRow sx={{ backgroundColor: COLORS.table_header_bg }}>
                      <TableCell sx={{ width: "18%", fontWeight: 600, fontSize: "0.72rem" }}>DATE</TableCell>
                      <TableCell sx={{ width: "16%", fontWeight: 600, fontSize: "0.72rem" }}>TYPE</TableCell>
                      <TableCell sx={{ width: "18%", fontWeight: 600, fontSize: "0.72rem" }}>VARIANT</TableCell>
                      <TableCell align="center" sx={{ width: "10%", fontWeight: 600, fontSize: "0.72rem" }}>QTY</TableCell>
                      <TableCell align="center" sx={{ width: "14%", fontWeight: 600, fontSize: "0.72rem" }}>PREV → NEW</TableCell>
                      <TableCell sx={{ width: "24%", fontWeight: 600, fontSize: "0.72rem" }}>NOTES</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {frame.inventoryLogs.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} align="center" sx={{ py: 5, color: COLORS.text_muted }}>
                          No inventory logs recorded yet.
                        </TableCell>
                      </TableRow>
                    ) : (
                      frame.inventoryLogs.map((log) => (
                        <TableRow key={log.id} hover>
                          <TableCell sx={{ fontSize: "0.77rem" }}>{log.createdAt}</TableCell>
                          <TableCell><Chip size="small" label={log.type} sx={{ fontSize: "0.7rem" }} /></TableCell>
                          <TableCell sx={{ fontFamily: "monospace", fontSize: "0.75rem" }}>{log.variantSku || "Base Frame"}</TableCell>
                          <TableCell align="center" sx={{ fontWeight: 700, color: log.quantity >= 0 ? "#059669" : COLORS.error }}>
                            {log.quantity > 0 ? `+${log.quantity}` : log.quantity}
                          </TableCell>
                          <TableCell align="center">{log.previousStock} → <strong>{log.newStock}</strong></TableCell>
                          <TableCell sx={{ fontSize: "0.77rem", color: COLORS.text_muted }}>{log.notes}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Box>
        </Card>
      </Box>
    </Wrapper>
  );
};

export default FrameDetailsView;
