"use client";

import React from "react";
import { TablePagination, Box } from "@mui/material";
import { COLORS } from "@/utils/enum";

interface BrandCategoryPaginationProps {
  count: number;
  page: number;
  rowsPerPage: number;
  onPageChange: (newPage: number) => void;
  onRowsPerPageChange: (newRowsPerPage: number) => void;
}

const BrandCategoryPagination = ({
  count,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
}: BrandCategoryPaginationProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        mt: 2,
        color: COLORS.pagination_text,
        "& .MuiTablePagination-root": {
          color: COLORS.pagination_text,
        },
        "& .MuiTablePagination-select": {
          color: COLORS.text_primary,
          fontWeight: 500,
        },
        "& .MuiTablePagination-selectIcon": {
          color: COLORS.icon_arrow,
        },
        "& .MuiTablePagination-actions": {
          "& button": {
            color: COLORS.primary,
            "&.Mui-disabled": {
              color: COLORS.text_placeholder,
            },
          },
        },
      }}
    >
      <TablePagination
        component="div"
        count={count}
        page={page}
        onPageChange={(_, newPage) => onPageChange(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => {
          onRowsPerPageChange(parseInt(e.target.value, 10));
        }}
        rowsPerPageOptions={[5, 10, 25, 50]}
        labelRowsPerPage="Rows per page:"
      />
    </Box>
  );
};

export default BrandCategoryPagination;
