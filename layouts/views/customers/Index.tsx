"use client";

import React, { useMemo, useState } from "react";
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
  Avatar,
  IconButton,
  Tooltip,
  Switch,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TablePagination,
  Alert,
} from "@mui/material";
import {
  AddRounded,
  SearchRounded,
  VisibilityOutlined,
  EditOutlined,
  DeleteOutlineRounded,
  RestartAltRounded,
  PeopleOutlineRounded,
  CheckCircleOutlineRounded,
  StarOutlineRounded,
  AccountBalanceWalletOutlined,
} from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import {
  CUSTOMER_GENDERS,
  CUSTOMER_GROUPS,
  CustomerGender,
  CustomerGroup,
  CustomerRecord,
  formatINR,
} from "./types";
import { useCustomerStore } from "./useCustomerStore";

const GROUP_COLORS: Record<CustomerGroup, { bg: string; color: string }> = {
  VIP: { bg: "#fef3c7", color: "#b45309" },
  Corporate: { bg: "#eef2ff", color: "#4338ca" },
  Wholesale: { bg: "#ecfeff", color: "#0e7490" },
  Regular: { bg: "#f1f5f9", color: "#475569" },
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

const CustomerListView = () => {
  const { customers, addCustomer, updateCustomer, deleteCustomer, toggleStatus } =
    useCustomerStore();

  // Filters & Pagination
  const [search, setSearch] = useState("");
  const [groupFilter, setGroupFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Dialog states
  const [viewTarget, setViewTarget] = useState<CustomerRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CustomerRecord | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<CustomerRecord | null>(null);
  const [formError, setFormError] = useState("");

  // Form fields
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [group, setGroup] = useState<CustomerGroup>("Regular");
  const [gender, setGender] = useState<CustomerGender>("Male");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  // KPIs
  const kpis = useMemo(() => {
    const total = customers.length;
    const active = customers.filter((c) => c.status).length;
    const vip = customers.filter((c) => c.group === "VIP" || c.group === "Wholesale").length;
    const revenue = customers.reduce((sum, c) => sum + c.totalSpent, 0);
    return [
      {
        label: "Total Customers",
        value: total,
        icon: <PeopleOutlineRounded sx={{ fontSize: 20, color: COLORS.primary }} />,
        bg: COLORS.active_bg,
      },
      {
        label: "Active Customers",
        value: active,
        icon: <CheckCircleOutlineRounded sx={{ fontSize: 20, color: "#059669" }} />,
        bg: "#ecfdf5",
      },
      {
        label: "VIP & Wholesale",
        value: vip,
        icon: <StarOutlineRounded sx={{ fontSize: 20, color: "#d97706" }} />,
        bg: "#fffbeb",
      },
      {
        label: "Total Revenue",
        value: formatINR(revenue),
        icon: <AccountBalanceWalletOutlined sx={{ fontSize: 20, color: "#4f46e5" }} />,
        bg: "#eef2ff",
      },
    ];
  }, [customers]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter((c) => {
      const matchSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q);
      const matchGroup = groupFilter === "All" || c.group === groupFilter;
      const matchStatus =
        statusFilter === "All" ||
        (statusFilter === "Active" ? c.status : !c.status);
      return matchSearch && matchGroup && matchStatus;
    });
  }, [customers, search, groupFilter, statusFilter]);

  const paginated = useMemo(() => {
    const start = page * rowsPerPage;
    return filtered.slice(start, start + rowsPerPage);
  }, [filtered, page, rowsPerPage]);

  const openAdd = () => {
    setEditing(null);
    setName("");
    setPhone("");
    setEmail("");
    setGroup("Regular");
    setGender("Male");
    setCity("");
    setAddress("");
    setNotes("");
    setFormError("");
    setFormOpen(true);
  };

  const openEdit = (c: CustomerRecord) => {
    setEditing(c);
    setName(c.name);
    setPhone(c.phone);
    setEmail(c.email);
    setGroup(c.group);
    setGender(c.gender);
    setCity(c.city);
    setAddress(c.address);
    setNotes(c.notes);
    setFormError("");
    setFormOpen(true);
  };

  const handleSave = () => {
    if (!name.trim()) {
      setFormError("Customer name is required.");
      return;
    }
    if (!phone.trim()) {
      setFormError("Phone number is required.");
      return;
    }
    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      group,
      gender,
      city: city.trim(),
      address: address.trim(),
      notes: notes.trim(),
      status: editing?.status ?? true,
    };
    if (editing) {
      updateCustomer(editing.id, payload);
    } else {
      addCustomer(payload);
    }
    setFormOpen(false);
  };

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
              Customers
            </Typography>
            <Typography sx={{ fontSize: "0.875rem", color: COLORS.text_muted }}>
              View and manage retail, VIP, corporate, and wholesale customers.
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddRounded />}
            onClick={openAdd}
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
            Add Customer
          </Button>
        </Box>

        {/* KPI Cards */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          {kpis.map((k) => (
            <Grid key={k.label} size={{ xs: 12, sm: 6, md: 3 }}>
              <Card
                elevation={0}
                sx={{
                  p: 2.25,
                  borderRadius: "14px",
                  backgroundColor: COLORS.white,
                  border: `1px solid ${COLORS.sidebar_border}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                }}
              >
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: "11px",
                    backgroundColor: k.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {k.icon}
                </Box>
                <Box>
                  <Typography sx={{ fontSize: "1.3rem", fontWeight: 700, color: COLORS.text_primary, lineHeight: 1.2 }}>
                    {k.value}
                  </Typography>
                  <Typography sx={{ fontSize: "0.76rem", color: COLORS.text_muted, fontWeight: 500 }}>
                    {k.label}
                  </Typography>
                </Box>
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
            <Grid size={{ xs: 12, md: 5 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Search name, code, phone, email, city..."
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
            <Grid size={{ xs: 6, md: 2.75 }}>
              <TextField
                select
                fullWidth
                size="small"
                label="Customer Group"
                value={groupFilter}
                onChange={(e) => {
                  setGroupFilter(e.target.value);
                  setPage(0);
                }}
              >
                <MenuItem value="All">All Groups</MenuItem>
                {CUSTOMER_GROUPS.map((g) => (
                  <MenuItem key={g} value={g}>
                    {g}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid size={{ xs: 6, md: 2.75 }}>
              <TextField
                select
                fullWidth
                size="small"
                label="Status"
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(0);
                }}
              >
                <MenuItem value="All">All Status</MenuItem>
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, md: 1.5 }}>
              <Button
                fullWidth
                size="small"
                startIcon={<RestartAltRounded sx={{ fontSize: 16 }} />}
                onClick={() => {
                  setSearch("");
                  setGroupFilter("All");
                  setStatusFilter("All");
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
                  <TableCell sx={{ width: "28%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text }}>
                    CUSTOMER
                  </TableCell>
                  <TableCell sx={{ width: "23%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text }}>
                    CONTACT
                  </TableCell>
                  <TableCell sx={{ width: "11%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text }}>
                    CITY
                  </TableCell>
                  <TableCell align="center" sx={{ width: "7%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text }}>
                    ORDERS
                  </TableCell>
                  <TableCell align="right" sx={{ width: "12%", fontWeight: 600, fontSize: "0.72rem", color: COLORS.table_header_text }}>
                    TOTAL SPENT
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
                      No customers found matching your filters.
                    </TableCell>
                  </TableRow>
                ) : (
                  paginated.map((c) => {
                    const gColor = GROUP_COLORS[c.group];
                    return (
                      <TableRow key={c.id} hover>
                        <TableCell sx={{ overflow: "hidden" }}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
                            <Avatar
                              sx={{
                                width: 36,
                                height: 36,
                                fontSize: "0.78rem",
                                fontWeight: 700,
                                bgcolor: COLORS.active_bg,
                                color: COLORS.primary,
                                flexShrink: 0,
                              }}
                            >
                              {getInitials(c.name)}
                            </Avatar>
                            <Box sx={{ minWidth: 0 }}>
                              <Typography
                                sx={{
                                  fontSize: "0.84rem",
                                  fontWeight: 600,
                                  color: COLORS.text_primary,
                                  cursor: "pointer",
                                  "&:hover": { color: COLORS.primary },
                                }}
                                noWrap
                                onClick={() => setViewTarget(c)}
                              >
                                {c.name}
                              </Typography>
                              <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, mt: 0.15 }}>
                                <Typography sx={{ fontSize: "0.71rem", color: COLORS.text_muted, fontFamily: "monospace" }}>
                                  {c.code}
                                </Typography>
                                <Chip
                                  size="small"
                                  label={c.group}
                                  sx={{
                                    height: 18,
                                    fontSize: "0.66rem",
                                    fontWeight: 600,
                                    backgroundColor: gColor.bg,
                                    color: gColor.color,
                                  }}
                                />
                              </Box>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ overflow: "hidden" }}>
                          <Typography sx={{ fontSize: "0.81rem", color: COLORS.text_primary }} noWrap>
                            {c.phone}
                          </Typography>
                          <Typography sx={{ fontSize: "0.72rem", color: COLORS.text_muted }} noWrap>
                            {c.email || "—"}
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ fontSize: "0.82rem", color: COLORS.text_secondary, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {c.city || "—"}
                        </TableCell>
                        <TableCell align="center" sx={{ fontSize: "0.83rem", fontWeight: 600 }}>
                          {c.totalOrders}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: "0.83rem", fontWeight: 600, color: COLORS.text_primary }}>
                          {formatINR(c.totalSpent)}
                        </TableCell>
                        <TableCell align="center">
                          <Switch
                            size="small"
                            checked={c.status}
                            onChange={() => toggleStatus(c.id)}
                            sx={{
                              "& .MuiSwitch-switchBase.Mui-checked": { color: COLORS.primary },
                              "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                                backgroundColor: COLORS.primary,
                              },
                            }}
                          />
                        </TableCell>
                        <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                          <Tooltip title="View Details" arrow>
                            <IconButton size="small" onClick={() => setViewTarget(c)}>
                              <VisibilityOutlined sx={{ fontSize: 18 }} />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Edit Customer" arrow>
                            <IconButton size="small" onClick={() => openEdit(c)}>
                              <EditOutlined sx={{ fontSize: 18 }} />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete Customer" arrow>
                            <IconButton
                              size="small"
                              onClick={() => setDeleteTarget(c)}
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

        {/* View Customer Details Dialog */}
        <Dialog open={Boolean(viewTarget)} onClose={() => setViewTarget(null)} maxWidth="xs" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>
            {viewTarget?.name}
            <Typography sx={{ fontSize: "0.78rem", color: COLORS.text_muted, fontWeight: 400 }}>
              {viewTarget?.code} • {viewTarget?.group} • {viewTarget?.gender}
            </Typography>
          </DialogTitle>
          <DialogContent dividers>
            {viewTarget && (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <Typography sx={{ fontSize: "0.84rem" }}><strong>Phone:</strong> {viewTarget.phone}</Typography>
                <Typography sx={{ fontSize: "0.84rem" }}><strong>Email:</strong> {viewTarget.email || "—"}</Typography>
                <Typography sx={{ fontSize: "0.84rem" }}><strong>City:</strong> {viewTarget.city || "—"}</Typography>
                <Typography sx={{ fontSize: "0.84rem" }}><strong>Address:</strong> {viewTarget.address || "—"}</Typography>
                <Typography sx={{ fontSize: "0.84rem" }}><strong>Total Orders:</strong> {viewTarget.totalOrders}</Typography>
                <Typography sx={{ fontSize: "0.84rem" }}><strong>Total Spent:</strong> {formatINR(viewTarget.totalSpent)}</Typography>
                <Typography sx={{ fontSize: "0.84rem" }}><strong>Last Visit:</strong> {viewTarget.lastVisit}</Typography>
                {viewTarget.notes && (
                  <Typography sx={{ fontSize: "0.82rem", color: COLORS.text_secondary, mt: 0.5 }}>
                    <strong>Notes:</strong> {viewTarget.notes}
                  </Typography>
                )}
              </Box>
            )}
          </DialogContent>
          <DialogActions sx={{ px: 3, py: 1.5 }}>
            <Button onClick={() => setViewTarget(null)}>Close</Button>
          </DialogActions>
        </Dialog>

        {/* Add / Edit Customer Dialog */}
        <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>
            {editing ? "Edit Customer" : "Add Customer"}
          </DialogTitle>
          <DialogContent dividers>
            {formError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {formError}
              </Alert>
            )}
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField required fullWidth size="small" label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField required fullWidth size="small" label="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth size="small" label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 6, sm: 3 }}>
                <TextField select fullWidth size="small" label="Group" value={group} onChange={(e) => setGroup(e.target.value as CustomerGroup)}>
                  {CUSTOMER_GROUPS.map((g) => (
                    <MenuItem key={g} value={g}>{g}</MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid size={{ xs: 6, sm: 3 }}>
                <TextField select fullWidth size="small" label="Gender" value={gender} onChange={(e) => setGender(e.target.value as CustomerGender)}>
                  {CUSTOMER_GENDERS.map((g) => (
                    <MenuItem key={g} value={g}>{g}</MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth size="small" label="City" value={city} onChange={(e) => setCity(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 8 }}>
                <TextField fullWidth size="small" label="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField fullWidth size="small" multiline rows={2} label="Notes (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ px: 3, py: 2 }}>
            <Button onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleSave} sx={{ backgroundColor: COLORS.primary }}>
              {editing ? "Update Customer" : "Save Customer"}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Delete Dialog */}
        <Dialog open={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} maxWidth="xs" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>Delete Customer?</DialogTitle>
          <DialogContent>
            <Typography sx={{ fontSize: "0.875rem", color: COLORS.text_secondary }}>
              Are you sure you want to delete <strong>{deleteTarget?.name}</strong> ({deleteTarget?.code})?
            </Typography>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button
              variant="contained"
              color="error"
              onClick={() => {
                if (deleteTarget) deleteCustomer(deleteTarget.id);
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

export default CustomerListView;
