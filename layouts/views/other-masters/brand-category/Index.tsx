"use client";

import React, { useState, useMemo } from "react";
import Wrapper from "../../../components/Wrapper";
import { Box, Card, Snackbar, Alert } from "@mui/material";
import { CheckCircleRounded } from "@mui/icons-material";
import { useModal } from "@/store/useModal";
import { COLORS } from "@/utils/enum";
import { BrandCategoryItem } from "./types";
import { INITIAL_BRAND_CATEGORIES } from "./initialData";
import BrandCategoryHeader from "./BrandCategoryHeader";
import BrandCategoryTable from "./BrandCategoryTable";
import BrandCategoryPagination from "./BrandCategoryPagination";
import BrandCategoryModal from "@/layouts/components/modals/BrandCategoryModal";

const BrandCategoryView = () => {
  const { showModal } = useModal();
  const [items, setItems] = useState<BrandCategoryItem[]>(INITIAL_BRAND_CATEGORIES);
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
          item.brandCategory.toLowerCase().includes(query) ||
          item.createdOn.toLowerCase().includes(query) ||
          item.sNo.toString().includes(query)
        );
      })
      .sort((a, b) => {
        const cmp = a.brandCategory.localeCompare(b.brandCategory);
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
            `Brand Category "${item.brandCategory}" marked as ${nextStatus ? "Active" : "Inactive"}.`
          );
          return { ...item, status: nextStatus };
        }
        return item;
      })
    );
  };

  const handleSaveBrandCategory = (data: Partial<BrandCategoryItem>) => {
    if (data.id) {
      // Edit existing
      setItems((prev) =>
        prev.map((item) =>
          item.id === data.id
            ? {
                ...item,
                brandCategory: data.brandCategory || item.brandCategory,
                status: data.status ?? item.status,
              }
            : item
        )
      );
      setSnackbarMessage("Brand Category updated successfully!");
    } else {
      // Add new
      const now = new Date();
      const day = String(now.getDate()).padStart(2, "0");
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const year = now.getFullYear();
      const formattedDate = `${day}/${month}/${year}`;

      const newItem: BrandCategoryItem = {
        id: Date.now(),
        sNo: items.length + 1,
        brandCategory: data.brandCategory || "New Category",
        createdOn: formattedDate,
        status: data.status ?? true,
      };
      setItems((prev) => [newItem, ...prev]);
      setSnackbarMessage("Brand Category created successfully!");
    }
  };

  const handleOpenAdd = () => {
    showModal(
      <BrandCategoryModal
        mode="add"
        onSave={handleSaveBrandCategory}
      />
    );
  };

  const handleOpenEdit = (item: BrandCategoryItem) => {
    showModal(
      <BrandCategoryModal
        mode="edit"
        item={item}
        onSave={handleSaveBrandCategory}
      />
    );
  };

  const handleOpenView = (item: BrandCategoryItem) => {
    showModal(
      <BrandCategoryModal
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
          {/* Header matching Screenshot 2 */}
          <BrandCategoryHeader
            searchQuery={searchQuery}
            onSearchChange={(query) => {
              setSearchQuery(query);
              setPage(0);
            }}
            onAddClick={handleOpenAdd}
          />

          {/* Table matching Screenshot 2 */}
          <BrandCategoryTable
            items={paginatedItems}
            sortOrder={sortOrder}
            onSortToggle={handleToggleSort}
            onView={handleOpenView}
            onEdit={handleOpenEdit}
            onToggleStatus={handleToggleStatus}
          />

          {/* Pagination */}
          <BrandCategoryPagination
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

export default BrandCategoryView;
