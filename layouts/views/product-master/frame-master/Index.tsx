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
  Switch,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TablePagination,
} from "@mui/material";
import {
  AddRounded,
  SearchRounded,
  VisibilityOutlined,
  EditOutlined,
  DeleteOutlineRounded,
  RestartAltRounded,
} from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import { FRAME_BRANDS, FRAME_CATEGORIES, FrameRecord, formatINR } from "./frameTypes";
import { useFrameStore } from "./useFrameStore";

const FrameMasterView = () => {
  const router = useRouter();
  const { frames, toggleFrameStatus, deleteFrame } = useFrameStore();

  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [deleteTarget, setDeleteTarget] = useState<FrameRecord | null>(null);

  const kpis = useMemo(() => {
    const total = frames.length;
    const active = frames.filter((f) => f.status).length;
    const totalVariants = frames.reduce((s, f) => s + f.variants.length, 0);
    const totalStock = frames.reduce((s, f) => s + f.availableStock, 0);
    const lowStock = frames.filter(
      (f) => f.availableStock > 0 && f.availableStock <= f.minimumStock
    ).length;
    const outOfStock = frames.filter((f) => f.availableStock <= 0).length;
    return [
      { label: "Total Frames", value: total, color: COLORS.primary },
      { label: "Active Frames", value: active, color: "#059669" },
      { label: "Total Variants", value: totalVariants, color: "#4f46e5" },
      { label: "Total Stock", value: totalStock, color: "#0891b2" },
      { label: "Low Stock", value: lowStock, color: "#d97706" },
      { label: "Out of Stock", value: outOfStock, color: COLORS.error },
    ];
  }, [frames]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return frames.filter((f) => {
      const matchSearch =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.sku.toLowerCase().includes(q) ||
        f.modelNumber.toLowerCase().includes(q) ||
        f.brand.toLowerCase().includes(q);
      const matchBrand = brandFilter === "All" || f.brand === brandFilter;
      const matchCat = categoryFilter === "All" || f.category === categoryFilter;
      return matchSearch && matchBrand && matchCat;
    });
  }, [frames, search, brandFilter, categoryFilter]);

  const paginated = useMemo(() => {
    const start = page * rowsPerPage;
    return filtered.slice(start, start + rowsPerPage);
  }, [filtered, page, rowsPerPage]);

  return (
    <Wrapper>
      <Box sx={{ maxWidth: 1400, mx: "auto", pb: 4 }}>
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
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, color: COLORS.text_primary }}>
              Frame Management
            </Typography>
            <Typography sx={{ fontSize: "0.875rem", color: COLORS.text_muted }}>
              Manage eyewear frames, specifications, pricing, stock, and colour/size variants.
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddRounded />}
            onClick={() => router.push("/dashboard/product-master/frame-master/add")}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              backgroundColor: COLORS.primary,
              "&:hover": { backgroundColor: COLORS.primary_hover },
              borderRadius: "10px",
              px: 2.5,
              py: 1.05,
            }}
          >
            Add Frame
          </Button>
        </Box>

        {/* KPI Cards */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          {kpis.map((k) => (
            <Grid key={k.label} size={{ xs: 6, sm: 4, md: 2 }}>
              <Card
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: "14px",
                  backgroundColor: COLORS.white,
                  border: `1px solid ${COLORS.sidebar_border}`,
                }}
              >
                <Typography sx={{ fontSize: "1.45rem", fontWeight: 700, color: k.color }}>
                  {k.value}
                </Typography>
                <Typography sx={{ fontSize: "0.75rem", color: COLORS.text_muted, fontWeight: 500 }}>
                  {k.label}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Table Card */}
        <Card
          elevation={0}
          sx={{
            p: { xs: 2, md: 3 },
            borderRadius: "14px",
            backgroundColor: COLORS.white,
            border: `1px solid ${COLORS.sidebar_border}`,
            boxShadow: `0 2px 12px ${COLORS.sidebar_shadow}`,
          }}
        >
          {/* Filters */}
          <Grid container spacing={1.5} sx={{ mb: 2.5, alignItems: "center" }}>
            <Grid size={{ xs: 12, md: 4.5 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Search frame name, SKU, model, brand..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(0);
                }}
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
            </Grid>
            <Grid size={{ xs: 6, md: 3 }}>
              <TextField
                select
                fullWidth
                size="small"
                label="Brand"
                value={brandFilter}
                onChange={(e) => {
                  setBrandFilter(e.target.value);
                  setPage(0);
                }}
              >
                <MenuItem value="All">All Brands</MenuItem>
                {FRAME_BRANDS.map((b) => (
                  <MenuItem key={b} value={b}>{b}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid size={{ xs: 6, md: 3 }}>
              <TextField
                select
                fullWidth
                size="small"
                label="Category"
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setPage(0);
                }}
              >
                <MenuItem value="All">All Categories</MenuItem>
                {FRAME_CATEGORIES.map((c) => (
                  <MenuItem key={c} value={c}>{c}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, md: 1.5 }}>
              <Button
                fullWidth
                size="small"
                startIcon={<RestartAltRounded sx={{ fontSize: 16 }} />}
                onClick={() => {
                  setSearch("");
                  setBrandFilter("All");
                  setCategoryFilter("All");
                  setPage(0);
                }}
                sx={{ textTransform: "none", color: COLORS.text_secondary, height: 40 }}
              >
                Clear
              </Button>
            </Grid>
          </Grid>

          {/* Compact Table (No Horizontal Scroll) */}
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
              sx={{
                width: "100%",
                tableLayout: "fixed",
                "& .MuiTableCell-root": { px: 1.25 },
              }}
            >
              <TableHead>
                <TableRow sx={{ backgroundColor: COLORS.table_header_bg }}>
                  <TableCell sx={{ width: "30%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text }}>
                    FRAME
                  </TableCell>
                  <TableCell sx={{ width: "16%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text }}>
                    CATEGORY
                  </TableCell>
                  <TableCell sx={{ width: "14%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text }}>
                    TYPE / MAT.
                  </TableCell>
                  <TableCell align="right" sx={{ width: "11%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text }}>
                    PRICE
                  </TableCell>
                  <TableCell align="center" sx={{ width: "10%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text }}>
                    STOCK
                  </TableCell>
                  <TableCell align="center" sx={{ width: "7%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text }}>
                    STATUS
                  </TableCell>
                  <TableCell align="right" sx={{ width: "12%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text }}>
                    ACTIONS
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginated.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 6, color: COLORS.text_muted }}>
                      No frames found matching your filters.
                    </TableCell>
                  </TableRow>
                ) : (
                  paginated.map((frame) => {
                    const stColor =
                      frame.availableStock <= 0
                        ? { bg: "#fef2f2", color: "#b91c1c" }
                        : frame.availableStock <= frame.minimumStock
                        ? { bg: "#fffbeb", color: "#b45309" }
                        : { bg: "#ecfdf5", color: "#047857" };
                    return (
                      <TableRow key={frame.id} hover>
                        <TableCell sx={{ overflow: "hidden" }}>
                          <Typography
                            sx={{
                              fontSize: "0.84rem",
                              fontWeight: 600,
                              cursor: "pointer",
                              "&:hover": { color: COLORS.primary },
                            }}
                            noWrap
                            onClick={() =>
                              router.push(
                                `/dashboard/product-master/frame-master/view?id=${frame.id}`
                              )
                            }
                          >
                            {frame.name}
                          </Typography>
                          <Typography sx={{ fontSize: "0.73rem", color: COLORS.text_muted }} noWrap>
                            {frame.brand} •{" "}
                            <Box component="span" sx={{ fontFamily: "monospace" }}>
                              {frame.sku}
                            </Box>
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ fontSize: "0.82rem", color: COLORS.text_secondary, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {frame.category}
                        </TableCell>
                        <TableCell sx={{ fontSize: "0.8rem", color: COLORS.text_secondary, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {frame.frameType} • {frame.material}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: "0.83rem", fontWeight: 600 }}>
                          {formatINR(frame.sellingPrice)}
                        </TableCell>
                        <TableCell align="center">
                          <Chip
                            size="small"
                            label={`${frame.availableStock} pcs`}
                            sx={{
                              fontSize: "0.71rem",
                              fontWeight: 600,
                              backgroundColor: stColor.bg,
                              color: stColor.color,
                            }}
                          />
                        </TableCell>
                        <TableCell align="center">
                          <Switch
                            size="small"
                            checked={frame.status}
                            onChange={() => toggleFrameStatus(frame.id)}
                            sx={{
                              "& .MuiSwitch-switchBase.Mui-checked": { color: COLORS.primary },
                              "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                                backgroundColor: COLORS.primary,
                              },
                            }}
                          />
                        </TableCell>
                        <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                          <Tooltip title="View & Manage Variants" arrow>
                            <IconButton
                              size="small"
                              onClick={() =>
                                router.push(
                                  `/dashboard/product-master/frame-master/view?id=${frame.id}`
                                )
                              }
                            >
                              <VisibilityOutlined sx={{ fontSize: 18 }} />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Edit Frame" arrow>
                            <IconButton
                              size="small"
                              onClick={() =>
                                router.push(
                                  `/dashboard/product-master/frame-master/edit?id=${frame.id}`
                                )
                              }
                            >
                              <EditOutlined sx={{ fontSize: 18 }} />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete Frame" arrow>
                            <IconButton
                              size="small"
                              onClick={() => setDeleteTarget(frame)}
                              sx={{ color: COLORS.error }}
                            >
                              <DeleteOutlineRounded sx={{ fontSize: 18 }} />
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

          <TablePagination
            component="div"
            count={filtered.length}
            page={page}
            onPageChange={(_, p) => setPage(p)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            rowsPerPageOptions={[5, 10, 25]}
          />
        </Card>

        {/* Delete Dialog */}
        <Dialog open={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} maxWidth="xs" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>Delete Frame?</DialogTitle>
          <DialogContent>
            <Typography sx={{ fontSize: "0.875rem", color: COLORS.text_secondary }}>
              Are you sure you want to delete <strong>{deleteTarget?.name}</strong> ({deleteTarget?.sku})?
            </Typography>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button
              variant="contained"
              color="error"
              onClick={() => {
                if (deleteTarget) deleteFrame(deleteTarget.id);
                setDeleteTarget(null);
              }}
            >
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Wrapper>
  );
};

export default FrameMasterView;
