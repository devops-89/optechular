"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Wrapper from "../../../components/Wrapper";
import { Box, Card, Snackbar, Alert } from "@mui/material";
import { CheckCircleRounded } from "@mui/icons-material";
import { useModal } from "@/store/useModal";
import { COLORS } from "@/utils/enum";
import { BrandItem } from "./types";
import { INITIAL_BRANDS } from "./initialData";
import BrandHeader from "./BrandHeader";
import BrandFilter from "./BrandFilter";
import BrandTable from "./BrandTable";
import BrandPagination from "./BrandPagination";
import { BrandModal } from "@/layouts/components/modals";

const BrandView = () => {
  const router = useRouter();
  const { showModal } = useModal();
  const [items, setItems] = useState<BrandItem[]>(INITIAL_BRANDS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("All Brand Groups");
  const [selectedBrandCategory, setSelectedBrandCategory] = useState("All Brand Categories");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  // Filtering & Sorting
  const filteredItems = useMemo(() => {
    return items
      .filter((item) => {
        // Search
        const query = searchQuery.trim().toLowerCase();
        const matchSearch =
          !query ||
          item.brandName.toLowerCase().includes(query) ||
          item.brandGroup.toLowerCase().includes(query) ||
          item.brandCategoryName.toLowerCase().includes(query);

        // Brand Group
        const matchGroup =
          selectedGroup === "All Brand Groups" ||
          item.brandGroup.toLowerCase() === selectedGroup.toLowerCase();

        // Brand Category
        const matchBrandCategory =
          selectedBrandCategory === "All Brand Categories" ||
          item.brandCategoryName.toLowerCase() === selectedBrandCategory.toLowerCase();

        // Category Filter
        let matchCategory = true;
        if (selectedCategory !== "All Categories") {
          if (selectedCategory.includes("F/S")) {
            matchCategory = item.activeFor.includes("F/S");
          } else if (selectedCategory.includes("(F)")) {
            matchCategory = item.activeFor.includes("F");
          } else if (selectedCategory.includes("(S)")) {
            matchCategory = item.activeFor.includes("S");
          } else if (selectedCategory.includes("(CL)")) {
            matchCategory = item.activeFor.includes("CL");
          }
        }

        // Status
        const matchStatus =
          selectedStatus === "All Status" ||
          (selectedStatus === "Active" ? item.status : !item.status);

        return matchSearch && matchGroup && matchBrandCategory && matchCategory && matchStatus;
      })
      .sort((a, b) => {
        const cmp = a.brandName.localeCompare(b.brandName);
        return sortOrder === "asc" ? cmp : -cmp;
      });
  }, [
    items,
    searchQuery,
    selectedGroup,
    selectedBrandCategory,
    selectedCategory,
    selectedStatus,
    sortOrder,
  ]);

  // Paginated Items
  const paginatedItems = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredItems.slice(start, start + rowsPerPage);
  }, [filteredItems, page, rowsPerPage]);

  // Handlers
  const handleClearFilters = () => {
    setSelectedGroup("All Brand Groups");
    setSelectedBrandCategory("All Brand Categories");
    setSelectedCategory("All Categories");
    setSelectedStatus("All Status");
    setSearchQuery("");
    setPage(0);
  };

  const handleToggleSort = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  const handleToggleStatus = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: !item.status } : item
      )
    );
  };

  const handleSaveBrand = (data: Partial<BrandItem>) => {
    if (data.id) {
      // Edit existing
      setItems((prev) =>
        prev.map((item) =>
          item.id === data.id
            ? {
                ...item,
                brandName: data.brandName || item.brandName,
                brandGroup: data.brandGroup || item.brandGroup,
                brandCategoryName: data.brandCategoryName || item.brandCategoryName,
                activeFor: data.activeFor || item.activeFor,
                status: data.status ?? item.status,
              }
            : item
        )
      );
      setSnackbarMessage("Brand updated successfully!");
    } else {
      // Add new
      const newBrand: BrandItem = {
        id: Date.now(),
        sNo: items.length + 1,
        brandName: data.brandName || "NEW BRAND",
        brandGroup: data.brandGroup || "OPTIMED",
        brandCategoryName: data.brandCategoryName || "Economy",
        activeFor: data.activeFor || "F/S",
        createdOn: new Date().toLocaleDateString("en-GB"),
        status: data.status ?? true,
      };
      setItems((prev) => [newBrand, ...prev]);
      setSnackbarMessage("Brand added successfully!");
    }
  };

  const handleOpenAdd = () => {
    router.push("/dashboard/product-master/brand/create");
  };

  const handleOpenEdit = (item: BrandItem) => {
    showModal(
      <BrandModal
        mode="edit"
        item={item}
        onSave={handleSaveBrand}
      />
    );
  };

  const handleOpenView = (item: BrandItem) => {
    showModal(
      <BrandModal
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
          {/* Header with Title, Search, and Add Brand Button */}
          <BrandHeader
            searchQuery={searchQuery}
            onSearchChange={(query) => {
              setSearchQuery(query);
              setPage(0);
            }}
            onAddClick={handleOpenAdd}
          />

          {/* Filter Bar with 4 Dropdowns */}
          <BrandFilter
            selectedGroup={selectedGroup}
            onGroupChange={(g) => {
              setSelectedGroup(g);
              setPage(0);
            }}
            selectedBrandCategory={selectedBrandCategory}
            onBrandCategoryChange={(c) => {
              setSelectedBrandCategory(c);
              setPage(0);
            }}
            selectedCategory={selectedCategory}
            onCategoryChange={(c) => {
              setSelectedCategory(c);
              setPage(0);
            }}
            selectedStatus={selectedStatus}
            onStatusChange={(s) => {
              setSelectedStatus(s);
              setPage(0);
            }}
            onClearFilters={handleClearFilters}
          />

          {/* Brands Table */}
          <BrandTable
            items={paginatedItems}
            sortOrder={sortOrder}
            onSortToggle={handleToggleSort}
            onView={handleOpenView}
            onEdit={handleOpenEdit}
            onToggleStatus={handleToggleStatus}
          />

          {/* Pagination */}
          <BrandPagination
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

export default BrandView;
