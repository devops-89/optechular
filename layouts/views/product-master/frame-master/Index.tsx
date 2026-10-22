"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Wrapper from "../../../components/Wrapper";
import { Box, Card } from "@mui/material";
import { useModal } from "@/store/useModal";
import { COLORS } from "@/utils/enum";
import { FrameMasterItem } from "./types";
import { INITIAL_FRAME_MASTERS } from "./initialData";
import FrameMasterHeader from "./FrameMasterHeader";
import FrameMasterFilter from "./FrameMasterFilter";
import FrameMasterTable from "./FrameMasterTable";
import FrameMasterPagination from "./FrameMasterPagination";
import { FrameMasterModal } from "@/layouts/components/modals";

const FrameMasterView = () => {
  const router = useRouter();
  const { showModal } = useModal();
  const [items, setItems] = useState<FrameMasterItem[]>(INITIAL_FRAME_MASTERS);
  const [selectedBrand, setSelectedBrand] = useState("All Brands");
  const [searchModelNo, setSearchModelNo] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Filtered Items
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchBrand =
        selectedBrand === "All Brands" || !selectedBrand
          ? true
          : item.brandName.toLowerCase() === selectedBrand.toLowerCase();

      const query = searchModelNo.trim().toLowerCase();
      const matchSearch =
        !query ||
        item.modelNo.toLowerCase().includes(query) ||
        item.brandName.toLowerCase().includes(query);

      return matchBrand && matchSearch;
    });
  }, [items, selectedBrand, searchModelNo]);

  // Paginated Items
  const paginatedItems = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredItems.slice(start, start + rowsPerPage);
  }, [filteredItems, page, rowsPerPage]);

  // Handlers
  const handleClearFilters = () => {
    setSelectedBrand("All Brands");
    setSearchModelNo("");
    setPage(0);
  };

  const handleToggleStatus = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: !item.status } : item
      )
    );
  };

  const handleOpenAdd = () => {
    router.push("/dashboard/product-master/frame-master/add");
  };

  const handleOpenEdit = (item: FrameMasterItem) => {
    router.push(`/dashboard/product-master/frame-master/edit?id=${item.id}`);
  };

  const handleOpenView = (item: FrameMasterItem) => {
    showModal(
      <FrameMasterModal
        mode="view"
        item={item}
      />
    );
  };

  return (
    <Wrapper>
      <Box sx={{ maxWidth: 1400, mx: "auto", pb: 4 }}>
        {/* Main Content Card Container */}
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
          <FrameMasterHeader onAddClick={handleOpenAdd} />

          {/* Filter Bar */}
          <FrameMasterFilter
            selectedBrand={selectedBrand}
            onBrandChange={(brand) => {
              setSelectedBrand(brand);
              setPage(0);
            }}
            searchModelNo={searchModelNo}
            onSearchChange={(search) => {
              setSearchModelNo(search);
              setPage(0);
            }}
            onClearFilters={handleClearFilters}
          />

          {/* Data Table */}
          <FrameMasterTable
            items={paginatedItems}
            onView={handleOpenView}
            onEdit={handleOpenEdit}
            onToggleStatus={handleToggleStatus}
          />

          {/* Pagination */}
          <FrameMasterPagination
            count={filteredItems.length}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={setPage}
            onRowsPerPageChange={(newRowsPerPage) => {
              setRowsPerPage(newRowsPerPage);
              setPage(0);
            }}
          />
        </Card>
      </Box>
    </Wrapper>
  );
};

export default FrameMasterView;
