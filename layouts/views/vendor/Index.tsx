"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Wrapper from "@/layouts/components/Wrapper";
import { Box, Card, Snackbar, Alert } from "@mui/material";
import { useModal } from "@/store/useModal";
import { COLORS } from "@/utils/enum";
import { VendorItem } from "./types";
import { INITIAL_VENDORS } from "./initialData";
import VendorHeader from "./VendorHeader";
import VendorTable from "./VendorTable";
import VendorPagination from "./VendorPagination";
import VendorModal from "@/layouts/components/modals/VendorModal";

export default function VendorView() {
  const router = useRouter();
  const { showModal } = useModal();
  const [items, setItems] = useState<VendorItem[]>(INITIAL_VENDORS);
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
          item.vendorName.toLowerCase().includes(query) ||
          item.phoneNo.toLowerCase().includes(query) ||
          item.emailId.toLowerCase().includes(query) ||
          item.billingMethod.toLowerCase().includes(query) ||
          item.sNo.toString().includes(query)
        );
      })
      .sort((a, b) => {
        const cmp = a.vendorName.localeCompare(b.vendorName);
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
            `Vendor "${item.vendorName}" marked as ${nextStatus ? "Active" : "Inactive"}.`
          );
          return { ...item, status: nextStatus };
        }
        return item;
      })
    );
  };

  const handleSaveVendor = (data: Partial<VendorItem>) => {
    if (data.id) {
      // Edit existing
      setItems((prev) =>
        prev.map((item) =>
          item.id === data.id
            ? {
                ...item,
                vendorName: data.vendorName || item.vendorName,
                phoneNo: data.phoneNo ?? item.phoneNo,
                emailId: data.emailId ?? item.emailId,
                billingMethod: data.billingMethod || item.billingMethod,
                address: data.address ?? item.address,
                gstNumber: data.gstNumber ?? item.gstNumber,
                contactPerson: data.contactPerson ?? item.contactPerson,
                status: data.status ?? item.status,
              }
            : item
        )
      );
      setSnackbarMessage(`Vendor "${data.vendorName}" updated successfully.`);
    } else {
      // Add new
      const newItem: VendorItem = {
        id: Date.now(),
        sNo: items.length + 1,
        vendorName: data.vendorName || "New Vendor",
        phoneNo: data.phoneNo || "",
        emailId: data.emailId || "",
        billingMethod: data.billingMethod || "Invoice",
        address: data.address || "",
        gstNumber: data.gstNumber || "",
        contactPerson: data.contactPerson || "",
        status: data.status ?? true,
      };
      setItems((prev) => [newItem, ...prev]);
      setSnackbarMessage(`Vendor "${newItem.vendorName}" created successfully.`);
    }
  };

  const handleOpenAdd = () => {
    router.push("/dashboard/vendor/create");
  };

  const handleOpenEdit = (item: VendorItem) => {
    showModal(<VendorModal mode="edit" item={item} onSave={handleSaveVendor} />);
  };

  const handleOpenView = (item: VendorItem) => {
    showModal(<VendorModal mode="view" item={item} />);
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
          {/* Header */}
          <VendorHeader
            searchQuery={searchQuery}
            onSearchChange={(val) => {
              setSearchQuery(val);
              setPage(0);
            }}
            onAddClick={handleOpenAdd}
          />

          {/* Table */}
          <VendorTable
            items={paginatedItems}
            sortOrder={sortOrder}
            onSortToggle={handleToggleSort}
            onView={handleOpenView}
            onEdit={handleOpenEdit}
            onToggleStatus={handleToggleStatus}
          />

          {/* Pagination */}
          <VendorPagination
            count={filteredItems.length}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={setPage}
            onRowsPerPageChange={(newVal) => {
              setRowsPerPage(newVal);
              setPage(0);
            }}
          />
        </Card>

        {/* Feedback Snackbar */}
        <Snackbar
          open={Boolean(snackbarMessage)}
          autoHideDuration={3500}
          onClose={() => setSnackbarMessage("")}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <Alert
            severity="success"
            onClose={() => setSnackbarMessage("")}
            sx={{
              borderRadius: "10px",
              boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
              fontWeight: 500,
            }}
          >
            {snackbarMessage}
          </Alert>
        </Snackbar>
      </Box>
    </Wrapper>
  );
}
