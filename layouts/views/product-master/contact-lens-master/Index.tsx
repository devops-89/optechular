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
  TablePagination,
  TableSortLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Switch,
} from "@mui/material";
import {
  AddRounded,
  SearchRounded,
  VisibilityOutlined,
  EditOutlined,
  DeleteOutlineRounded,
  Inventory2Outlined,
  LayersOutlined,
  CheckCircleOutlineRounded,
  WarningAmberRounded,
  RemoveShoppingCartOutlined,
  SwapHorizRounded,
  RestartAltRounded,
} from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import {
  LENS_CATEGORIES,
  LENS_MATERIALS,
  LENS_TYPES,
  Lens,
  deriveStockStatus,
  formatCurrency,
} from "./types";
import { useLensStore } from "./useLensStore";
import StockMovementModal from "./StockMovementModal";

type SortKey =
  | "name"
  | "sku"
  | "brandName"
  | "index"
  | "purchasePrice"
  | "sellingPrice"
  | "availableStock";

const LensManagementDashboard = () => {
  const router = useRouter();
  const { lenses, brands, deleteLens, toggleLensStatus } = useLensStore();

  // Filters
  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [materialFilter, setMaterialFilter] = useState("All");
  const [stockFilter, setStockFilter] = useState("All");

  // Sorting & Pagination
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Dialogs
  const [deleteTarget, setDeleteTarget] = useState<Lens | null>(null);
  const [stockTarget, setStockTarget] = useState<Lens | null>(null);

  // KPI Metrics
  const kpis = useMemo(() => {
    const totalLenses = lenses.length;
    const activeLenses = lenses.filter((l) => l.status === "Active").length;
    const totalVariants = lenses.reduce((acc, l) => acc + l.variants.length, 0);
    const totalStock = lenses.reduce(
      (acc, l) => acc + l.inventory.availableStock,
      0
    );
    const lowStock = lenses.filter(
      (l) =>
        deriveStockStatus(
          l.inventory.availableStock,
          l.inventory.minimumStockLevel
        ) === "Low Stock"
    ).length;
    const outOfStock = lenses.filter(
      (l) =>
        deriveStockStatus(
          l.inventory.availableStock,
          l.inventory.minimumStockLevel
        ) === "Out of Stock"
    ).length;
    return [
      {
        label: "Total Lenses",
        value: totalLenses,
        icon: <LayersOutlined sx={{ fontSize: 20, color: COLORS.primary }} />,
        bg: COLORS.active_bg,
      },
      {
        label: "Active Lenses",
        value: activeLenses,
        icon: (
          <CheckCircleOutlineRounded sx={{ fontSize: 20, color: "#059669" }} />
        ),
        bg: "#ecfdf5",
      },
      {
        label: "Total Lens Variants",
        value: totalVariants,
        icon: <Inventory2Outlined sx={{ fontSize: 20, color: "#4f46e5" }} />,
        bg: "#eef2ff",
      },
      {
        label: "Total Stock",
        value: totalStock.toLocaleString("en-IN"),
        icon: <SwapHorizRounded sx={{ fontSize: 20, color: "#0891b2" }} />,
        bg: "#ecfeff",
      },
      {
        label: "Low Stock Lenses",
        value: lowStock,
        icon: <WarningAmberRounded sx={{ fontSize: 20, color: "#d97706" }} />,
        bg: "#fffbeb",
      },
      {
        label: "Out of Stock Lenses",
        value: outOfStock,
        icon: (
          <RemoveShoppingCartOutlined
            sx={{ fontSize: 20, color: COLORS.error }}
          />
        ),
        bg: "#fef2f2",
      },
    ];
  }, [lenses]);

  // Filtered & Sorted list
  const filteredLenses = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = lenses.filter((l) => {
      const stockStatus = deriveStockStatus(
        l.inventory.availableStock,
        l.inventory.minimumStockLevel
      );
      const matchSearch =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.sku.toLowerCase().includes(q) ||
        l.brandName.toLowerCase().includes(q) ||
        l.barcode.toLowerCase().includes(q);
      const matchBrand = brandFilter === "All" || l.brandName === brandFilter;
      const matchCategory =
        categoryFilter === "All" || l.category === categoryFilter;
      const matchType = typeFilter === "All" || l.lensType === typeFilter;
      const matchMaterial =
        materialFilter === "All" || l.material === materialFilter;
      const matchStock = stockFilter === "All" || stockStatus === stockFilter;
      return (
        matchSearch &&
        matchBrand &&
        matchCategory &&
        matchType &&
        matchMaterial &&
        matchStock
      );
    });

    return [...list].sort((a, b) => {
      const dir = sortDir === "asc" ? 1 : -1;
      switch (sortKey) {
        case "purchasePrice":
          return (a.pricing.purchasePrice - b.pricing.purchasePrice) * dir;
        case "sellingPrice":
          return (a.pricing.sellingPrice - b.pricing.sellingPrice) * dir;
        case "availableStock":
          return (a.inventory.availableStock - b.inventory.availableStock) * dir;
        default:
          return String(a[sortKey]).localeCompare(String(b[sortKey])) * dir;
      }
    });
  }, [
    lenses,
    search,
    brandFilter,
    categoryFilter,
    typeFilter,
    materialFilter,
    stockFilter,
    sortKey,
    sortDir,
  ]);

  const paginatedLenses = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredLenses.slice(start, start + rowsPerPage);
  }, [filteredLenses, page, rowsPerPage]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const handleClearFilters = () => {
    setSearch("");
    setBrandFilter("All");
    setCategoryFilter("All");
    setTypeFilter("All");
    setMaterialFilter("All");
    setStockFilter("All");
    setPage(0);
  };

  return (
    <Wrapper>
      <Box sx={{ maxWidth: 1450, mx: "auto", pb: 4 }}>
        {/* Header Card */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            gap: 2,
            mb: 3,
          }}
        >
          <Box>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                color: COLORS.text_primary,
                letterSpacing: "-0.015em",
              }}
            >
              Lens Management
            </Typography>
            <Typography sx={{ fontSize: "0.875rem", color: COLORS.text_muted }}>
              Manage ophthalmic &amp; contact lenses, power configurations, variants, pricing, and inventory.
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={<AddRounded />}
            onClick={() =>
              router.push("/dashboard/product-master/contact-lens-master/add")
            }
            sx={{
              textTransform: "none",
              fontWeight: 600,
              backgroundColor: COLORS.primary,
              "&:hover": { backgroundColor: COLORS.primary_hover },
              borderRadius: "10px",
              px: 2.5,
              py: 1.1,
              boxShadow: `0 4px 14px ${COLORS.primary_glow}`,
            }}
          >
            Add New Lens
          </Button>
        </Box>

        {/* KPI Cards */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          {kpis.map((kpi) => (
            <Grid key={kpi.label} size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
              <Card
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: "14px",
                  backgroundColor: COLORS.white,
                  border: `1px solid ${COLORS.sidebar_border}`,
                  boxShadow: `0 2px 10px ${COLORS.sidebar_shadow}`,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: "10px",
                    backgroundColor: kpi.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 1.5,
                  }}
                >
                  {kpi.icon}
                </Box>
                <Typography
                  sx={{
                    fontSize: "1.45rem",
                    fontWeight: 700,
                    color: COLORS.text_primary,
                    lineHeight: 1.2,
                  }}
                >
                  {kpi.value}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.75rem",
                    color: COLORS.text_muted,
                    fontWeight: 500,
                    mt: 0.4,
                  }}
                >
                  {kpi.label}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Main Table Card */}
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
            <Grid size={{ xs: 12, md: 3 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Search lens name, SKU, brand, barcode..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(0);
                }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchRounded sx={{ color: COLORS.search_icon, fontSize: 19 }} />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </Grid>

            <Grid size={{ xs: 6, sm: 4, md: 1.6 }}>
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
                {brands.map((b) => (
                  <MenuItem key={b.id} value={b.name}>
                    {b.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={{ xs: 6, sm: 4, md: 1.8 }}>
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
                {LENS_CATEGORIES.map((c) => (
                  <MenuItem key={c} value={c}>
                    {c}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={{ xs: 6, sm: 4, md: 1.6 }}>
              <TextField
                select
                fullWidth
                size="small"
                label="Lens Type"
                value={typeFilter}
                onChange={(e) => {
                  setTypeFilter(e.target.value);
                  setPage(0);
                }}
              >
                <MenuItem value="All">All Types</MenuItem>
                {LENS_TYPES.map((t) => (
                  <MenuItem key={t} value={t}>
                    {t}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={{ xs: 6, sm: 4, md: 1.5 }}>
              <TextField
                select
                fullWidth
                size="small"
                label="Material"
                value={materialFilter}
                onChange={(e) => {
                  setMaterialFilter(e.target.value);
                  setPage(0);
                }}
              >
                <MenuItem value="All">All Materials</MenuItem>
                {LENS_MATERIALS.map((m) => (
                  <MenuItem key={m} value={m}>
                    {m}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={{ xs: 6, sm: 4, md: 1.5 }}>
              <TextField
                select
                fullWidth
                size="small"
                label="Stock Status"
                value={stockFilter}
                onChange={(e) => {
                  setStockFilter(e.target.value);
                  setPage(0);
                }}
              >
                <MenuItem value="All">All Stock</MenuItem>
                <MenuItem value="In Stock">In Stock</MenuItem>
                <MenuItem value="Low Stock">Low Stock</MenuItem>
                <MenuItem value="Out of Stock">Out of Stock</MenuItem>
              </TextField>
            </Grid>

            <Grid size={{ xs: 6, sm: 4, md: 1 }}>
              <Button
                fullWidth
                size="small"
                onClick={handleClearFilters}
                startIcon={<RestartAltRounded sx={{ fontSize: 16 }} />}
                sx={{
                  textTransform: "none",
                  color: COLORS.text_secondary,
                  fontWeight: 600,
                  height: 40,
                  "&:hover": { backgroundColor: COLORS.hover_bg },
                }}
              >
                Clear
              </Button>
            </Grid>
          </Grid>

          {/* Data Table */}
          <TableContainer
            component={Paper}
            elevation={0}
            sx={{
              borderRadius: "12px",
              border: `1px solid ${COLORS.table_border}`,
              backgroundColor: COLORS.white,
              overflowX: "hidden",
            }}
          >
            <Table
              sx={{
                width: "100%",
                tableLayout: "fixed",
                "& .MuiTableCell-root": {
                  px: 1.25,
                },
              }}
            >
              <TableHead>
                <TableRow
                  sx={{
                    backgroundColor: COLORS.table_header_bg,
                    borderBottom: `1px solid ${COLORS.table_border}`,
                  }}
                >
                  <TableCell sx={{ width: "31%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text }}>
                    <TableSortLabel
                      active={sortKey === "name"}
                      direction={sortKey === "name" ? sortDir : "asc"}
                      onClick={() => handleSort("name")}
                    >
                      LENS
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ width: "13%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text }}>
                    TYPE
                  </TableCell>
                  <TableCell sx={{ width: "15%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text }}>
                    <TableSortLabel
                      active={sortKey === "index"}
                      direction={sortKey === "index" ? sortDir : "asc"}
                      onClick={() => handleSort("index")}
                    >
                      MATERIAL
                    </TableSortLabel>
                  </TableCell>
                  <TableCell align="right" sx={{ width: "11%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text }}>
                    <TableSortLabel
                      active={sortKey === "sellingPrice"}
                      direction={sortKey === "sellingPrice" ? sortDir : "asc"}
                      onClick={() => handleSort("sellingPrice")}
                    >
                      PRICE
                    </TableSortLabel>
                  </TableCell>
                  <TableCell align="center" sx={{ width: "10%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text }}>
                    <TableSortLabel
                      active={sortKey === "availableStock"}
                      direction={sortKey === "availableStock" ? sortDir : "asc"}
                      onClick={() => handleSort("availableStock")}
                    >
                      STOCK
                    </TableSortLabel>
                  </TableCell>
                  <TableCell align="center" sx={{ width: "7%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text }}>
                    STATUS
                  </TableCell>
                  <TableCell align="right" sx={{ width: "13%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text, pr: 1.5 }}>
                    ACTIONS
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {paginatedLenses.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} sx={{ textAlign: "center", py: 6 }}>
                      <Typography sx={{ color: COLORS.text_muted, fontSize: "0.9rem" }}>
                        No lenses found matching your filters.
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedLenses.map((lens) => {
                    const stockStatus = deriveStockStatus(
                      lens.inventory.availableStock,
                      lens.inventory.minimumStockLevel
                    );
                    const stockChipColor =
                      stockStatus === "In Stock"
                        ? { bg: "#ecfdf5", color: "#047857" }
                        : stockStatus === "Low Stock"
                        ? { bg: "#fffbeb", color: "#b45309" }
                        : { bg: "#fef2f2", color: "#b91c1c" };

                    return (
                      <TableRow
                        key={lens.id}
                        sx={{
                          borderBottom: `1px solid ${COLORS.table_row_border}`,
                          "&:hover": { backgroundColor: COLORS.table_row_hover },
                        }}
                      >
                        <TableCell sx={{ py: 1.4 }}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                            <Box
                              component="img"
                              src={lens.imageUrl}
                              alt={lens.name}
                              sx={{
                                width: 42,
                                height: 42,
                                borderRadius: "9px",
                                objectFit: "cover",
                                border: `1px solid ${COLORS.sidebar_border}`,
                                flexShrink: 0,
                              }}
                            />
                            <Box sx={{ minWidth: 0 }}>
                              <Typography
                                sx={{
                                  fontSize: "0.84rem",
                                  fontWeight: 600,
                                  color: COLORS.text_primary,
                                  cursor: "pointer",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                  "&:hover": { color: COLORS.primary },
                                }}
                                onClick={() =>
                                  router.push(
                                    `/dashboard/product-master/contact-lens-master/view?id=${lens.id}`
                                  )
                                }
                              >
                                {lens.name}
                              </Typography>
                              <Typography
                                sx={{
                                  fontSize: "0.73rem",
                                  color: COLORS.text_muted,
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                }}
                              >
                                {lens.brandName} •{" "}
                                <Box component="span" sx={{ fontFamily: "monospace" }}>
                                  {lens.sku}
                                </Box>
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ fontSize: "0.83rem", color: COLORS.text_secondary, whiteSpace: "nowrap" }}>
                          {lens.lensType}
                        </TableCell>
                        <TableCell sx={{ fontSize: "0.83rem", color: COLORS.text_secondary, whiteSpace: "nowrap" }}>
                          {lens.material} •{" "}
                          <Box component="span" sx={{ fontWeight: 600, color: COLORS.text_primary }}>
                            {lens.index}
                          </Box>
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: "0.84rem", fontWeight: 600, color: COLORS.text_primary, whiteSpace: "nowrap" }}>
                          {formatCurrency(lens.pricing.sellingPrice)}
                        </TableCell>
                        <TableCell align="center" sx={{ whiteSpace: "nowrap" }}>
                          <Chip
                            label={`${lens.inventory.availableStock} ${lens.inventory.stockUnit}`}
                            size="small"
                            sx={{
                              fontWeight: 600,
                              fontSize: "0.73rem",
                              backgroundColor: stockChipColor.bg,
                              color: stockChipColor.color,
                            }}
                          />
                        </TableCell>
                        <TableCell align="center">
                          <Tooltip
                            title={
                              lens.status === "Active"
                                ? "Active (click to deactivate)"
                                : "Inactive (click to activate)"
                            }
                            arrow
                          >
                            <Switch
                              size="small"
                              checked={lens.status === "Active"}
                              onChange={() => toggleLensStatus(lens.id)}
                              sx={{
                                "& .MuiSwitch-switchBase.Mui-checked": {
                                  color: COLORS.primary,
                                },
                                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track":
                                  {
                                    backgroundColor: COLORS.primary,
                                  },
                              }}
                            />
                          </Tooltip>
                        </TableCell>
                        <TableCell align="right" sx={{ pr: 1.5, whiteSpace: "nowrap" }}>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "flex-end",
                              gap: 0.25,
                            }}
                          >
                            <Tooltip title="Stock Movement" arrow>
                              <IconButton
                                size="small"
                                onClick={() => setStockTarget(lens)}
                                sx={{
                                  color: "#0891b2",
                                  "&:hover": { backgroundColor: "#ecfeff" },
                                }}
                              >
                                <SwapHorizRounded sx={{ fontSize: 18 }} />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="View Full Details" arrow>
                              <IconButton
                                size="small"
                                onClick={() =>
                                  router.push(
                                    `/dashboard/product-master/contact-lens-master/view?id=${lens.id}`
                                  )
                                }
                                sx={{
                                  color: COLORS.action_icon,
                                  "&:hover": {
                                    color: COLORS.action_icon_hover,
                                    backgroundColor: COLORS.hover_bg,
                                  },
                                }}
                              >
                                <VisibilityOutlined sx={{ fontSize: 18 }} />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Edit Lens" arrow>
                              <IconButton
                                size="small"
                                onClick={() =>
                                  router.push(
                                    `/dashboard/product-master/contact-lens-master/edit?id=${lens.id}`
                                  )
                                }
                                sx={{
                                  color: COLORS.action_edit,
                                  "&:hover": {
                                    color: COLORS.action_edit_hover,
                                    backgroundColor: COLORS.hover_bg,
                                  },
                                }}
                              >
                                <EditOutlined sx={{ fontSize: 18 }} />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete Lens" arrow>
                              <IconButton
                                size="small"
                                onClick={() => setDeleteTarget(lens)}
                                sx={{
                                  color: COLORS.error,
                                  "&:hover": { backgroundColor: COLORS.error_bg_hover },
                                }}
                              >
                                <DeleteOutlineRounded sx={{ fontSize: 18 }} />
                              </IconButton>
                            </Tooltip>
                          </Box>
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
            count={filteredLenses.length}
            page={page}
            onPageChange={(_, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            rowsPerPageOptions={[5, 10, 25]}
          />
        </Card>

        {/* Delete Confirmation Dialog */}
        <Dialog
          open={Boolean(deleteTarget)}
          onClose={() => setDeleteTarget(null)}
          maxWidth="xs"
          fullWidth
        >
          <DialogTitle sx={{ fontWeight: 700, color: COLORS.text_primary }}>
            Delete Lens?
          </DialogTitle>
          <DialogContent>
            <Typography sx={{ fontSize: "0.875rem", color: COLORS.text_secondary }}>
              Are you sure you want to delete{" "}
              <strong>{deleteTarget?.name}</strong> ({deleteTarget?.sku})? This will remove all associated variants and local history.
            </Typography>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button
              onClick={() => setDeleteTarget(null)}
              sx={{ textTransform: "none", color: COLORS.text_secondary }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={() => {
                if (deleteTarget) deleteLens(deleteTarget.id);
                setDeleteTarget(null);
              }}
              sx={{ textTransform: "none", borderRadius: "8px" }}
            >
              Delete
            </Button>
          </DialogActions>
        </Dialog>

        {/* Quick Stock Movement Modal */}
        <StockMovementModal
          open={Boolean(stockTarget)}
          onClose={() => setStockTarget(null)}
          lens={stockTarget}
        />
      </Box>
    </Wrapper>
  );
};

export default LensManagementDashboard;
