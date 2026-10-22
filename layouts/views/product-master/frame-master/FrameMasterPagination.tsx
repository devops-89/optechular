"use client";

import React from "react";
import { TablePagination, Box } from "@mui/material";
import { COLORS } from "@/utils/enum";

interface FrameMasterPaginationProps {
  count: number;
  page: number;
  rowsPerPage?: number;
  onPageChange: (newPage: number) => void;
  onRowsPerPageChange: (newRowsPerPage: number) => void;
  rowsPerPageOptions?: number[];
}

const FrameMasterPagination = ({
  count,
  page,
  rowsPerPage = 10,
  onPageChange,
  onRowsPerPageChange,
  rowsPerPageOptions = [10, 25, 50, 100],
}: FrameMasterPaginationProps) => {
  const handleChangePage = (
    _event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number,
  ) => {
    onPageChange(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    onRowsPerPageChange(parseInt(event.target.value, 10));
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        mt: 1.5,
        pt: 0.5,
      }}
    >
      <TablePagination
        component="div"
        count={count}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={rowsPerPageOptions}
        labelRowsPerPage="Per page:"
        sx={{
          borderTop: "none",
          color: COLORS.text_secondary,
          "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
            {
              fontSize: "0.825rem",
              color: COLORS.text_secondary,
            },
          "& .MuiTablePagination-select": {
            fontSize: "0.825rem",
            color: COLORS.text_primary,
          },
          "& .MuiTablePagination-actions": {
            color: COLORS.pagination_text,
            "& .MuiIconButton-root": {
              color: COLORS.pagination_text,
              "&.Mui-disabled": {
                color: "#cbd5e1",
              },
              "&:hover": {
                backgroundColor: COLORS.pagination_hover,
              },
            },
          },
        }}
      />
    </Box>
  );
};

export default FrameMasterPagination;
