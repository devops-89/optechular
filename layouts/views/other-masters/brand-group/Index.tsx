"use client";

import React, { useState, useMemo } from "react";
import Wrapper from "../../../components/Wrapper";
import { Box, Card, Snackbar, Alert } from "@mui/material";
import { CheckCircleRounded } from "@mui/icons-material";
import { useModal } from "@/store/useModal";
import { COLORS } from "@/utils/enum";
import { BrandGroupItem } from "./types";
import { INITIAL_BRAND_GROUPS } from "./initialData";
import BrandGroupHeader from "./BrandGroupHeader";
import BrandGroupTable from "./BrandGroupTable";
import BrandGroupPagination from "./BrandGroupPagination";
import BrandGroupModal from "@/layouts/components/modals/BrandGroupModal";

const BrandGroupView = () => {
  const { showModal } = useModal();
  const [items, setItems] = useState<BrandGroupItem[]>(INITIAL_BRAND_GROUPS);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  // Filtering & Sorting
  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items
      .filter((item) => {
        if (!query) return true;
        return (
          item.brandGroup.toLowerCase().includes(query) ||
          item.createdOn.toLowerCase().includes(query) ||
          item.sNo.toString().includes(query)
        );
      })
      .sort((a, b) => {
        const cmp = a.brandGroup.localeCompare(b.brandGroup);
        return sortOrder === "asc" ? cmp : -cmp;
      });
  }, [items, searchQuery, sortOrder]);

  // Paginated Items
  const paginatedItems = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredItems.slice(start, start + rowsPerPage);
  }, [filteredItems, page, rowsPerPage]);

  const handleToggleSort = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  const handleToggleStatus = (id: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextStatus = !item.status;
          setSnackbarMessage(
            `Brand Group "${item.brandGroup}" marked as ${nextStatus ? "Active" : "Inactive"}.`
          );
          return { ...item, status: nextStatus };
        }
        return item;
      })
    );
  };

  const handleSaveBrandGroup = (data: Partial<BrandGroupItem>) => {
    if (data.id) {
      // Edit existing
      setItems((prev) =>
        prev.map((item) =>
          item.id === data.id
            ? {
                ...item,
                brandGroup: data.brandGroup || item.brandGroup,
                status: data.status ?? item.status,
              }
            : item
        )
      );
      setSnackbarMessage("Brand Group updated successfully!");
    } else {
      // Add new
      const now = new Date();
      const day = String(now.getDate()).padStart(2, "0");
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const year = now.getFullYear();
      const formattedDate = `${day}/${month}/${year}`;

      const newItem: BrandGroupItem = {
        id: Date.now(),
        sNo: items.length + 1,
        brandGroup: data.brandGroup || "NEW BRAND GROUP",
        createdOn: formattedDate,
        status: data.status ?? true,
      };
      setItems((prev) => [newItem, ...prev]);
      setSnackbarMessage("Brand Group created successfully!");
    }
  };

  const handleOpenAdd = () => {
    showModal(
      <BrandGroupModal
        mode="add"
        onSave={handleSaveBrandGroup}
      />
    );
  };

  const handleOpenEdit = (item: BrandGroupItem) => {
    showModal(
      <BrandGroupModal
        mode="edit"
        item={item}
        onSave={handleSaveBrandGroup}
      />
    );
  };

  const handleOpenView = (item: BrandGroupItem) => {
    showModal(
      <BrandGroupModal
        mode="view"
        item={item}
      />
    );
  };

  return (
    <Wrapper>
      <Box sx={{ maxWidth: 1400, mx: "auto", pb: 4 }}>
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
          {/* Header with Title, Search, and + Add Brand Group Button */}
          <BrandGroupHeader
            searchQuery={searchQuery}
            onSearchChange={(query) => {
              setSearchQuery(query);
              setPage(0);
            }}
            onAddClick={handleOpenAdd}
          />

          {/* Table matching Screenshot 1 */}
          <BrandGroupTable
            items={paginatedItems}
            sortOrder={sortOrder}
            onSortToggle={handleToggleSort}
            onView={handleOpenView}
            onEdit={handleOpenEdit}
            onToggleStatus={handleToggleStatus}
          />

          {/* Pagination */}
          <BrandGroupPagination
            count={filteredItems.length}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={setPage}
            onRowsPerPageChange={(newRows) => {
              setRowsPerPage(newRows);
              setPage(0);
            }}
          />
        </Card>

        {/* Feedback Snackbar */}
        <Snackbar
          open={Boolean(snackbarMessage)}
          autoHideDuration={3000}
          onClose={() => setSnackbarMessage("")}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <Alert
            onClose={() => setSnackbarMessage("")}
            severity="success"
            icon={<CheckCircleRounded fontSize="inherit" />}
            sx={{
              backgroundColor: COLORS.white,
              color: COLORS.text_primary,
              boxShadow: `0 4px 20px ${COLORS.sidebar_shadow}`,
              border: `1px solid ${COLORS.sidebar_border}`,
              borderRadius: "10px",
              fontWeight: 500,
              "& .MuiAlert-icon": {
                color: COLORS.status_online,
              },
            }}
          >
            {snackbarMessage}
          </Alert>
        </Snackbar>
      </Box>
    </Wrapper>
  );
};

export default BrandGroupView;
