"use client";

import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Switch,
  Tooltip,
  Box,
  Typography,
  TableSortLabel,
} from "@mui/material";
import { VisibilityOutlined, EditOutlined } from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import { BrandItem } from "./types";

interface BrandTableProps {
  items: BrandItem[];
  sortOrder: "asc" | "desc";
  onSortToggle: () => void;
  onView: (item: BrandItem) => void;
  onEdit: (item: BrandItem) => void;
  onToggleStatus: (id: number) => void;
}

const BrandTable = ({
  items,
  sortOrder,
  onSortToggle,
  onView,
  onEdit,
  onToggleStatus,
}: BrandTableProps) => {
  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{
        borderRadius: "12px",
        border: `1px solid ${COLORS.table_border}`,
        backgroundColor: COLORS.white,
        overflowX: "auto",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.03)",
      }}
    >
      <Table sx={{ minWidth: 850 }}>
        <TableHead>
          <TableRow
            sx={{
              backgroundColor: COLORS.table_header_bg,
              borderBottom: `1px solid ${COLORS.table_border}`,
            }}
          >
            <TableCell
              sx={{
                fontWeight: 600,
                fontSize: "0.75rem",
                color: COLORS.table_header_text,
                py: 1.5,
                letterSpacing: "0.05em",
              }}
            >
              S.NO
            </TableCell>

            <TableCell
              sx={{
                fontWeight: 600,
                fontSize: "0.75rem",
                color: COLORS.table_header_text,
                py: 1.5,
                letterSpacing: "0.05em",
              }}
            >
              <TableSortLabel
                active
                direction={sortOrder}
                onClick={onSortToggle}
                sx={{
                  "& .MuiTableSortLabel-icon": {
                    color: `${COLORS.primary} !important`,
                  },
                }}
              >
                BRAND NAME
              </TableSortLabel>
            </TableCell>

            <TableCell
              sx={{
                fontWeight: 600,
                fontSize: "0.75rem",
                color: COLORS.table_header_text,
                py: 1.5,
                letterSpacing: "0.05em",
              }}
            >
              BRAND GROUP
            </TableCell>

            <TableCell
              sx={{
                fontWeight: 600,
                fontSize: "0.75rem",
                color: COLORS.table_header_text,
                py: 1.5,
                letterSpacing: "0.05em",
              }}
            >
              BRAND CATEGORY NAME
            </TableCell>

            <TableCell
              sx={{
                fontWeight: 600,
                fontSize: "0.75rem",
                color: COLORS.table_header_text,
                py: 1.5,
                letterSpacing: "0.05em",
              }}
            >
              ACTIVE FOR
            </TableCell>

            <TableCell
              sx={{
                fontWeight: 600,
                fontSize: "0.75rem",
                color: COLORS.table_header_text,
                py: 1.5,
                letterSpacing: "0.05em",
              }}
            >
              CREATED ON
            </TableCell>

            <TableCell
              sx={{
                fontWeight: 600,
                fontSize: "0.75rem",
                color: COLORS.table_header_text,
                py: 1.5,
                letterSpacing: "0.05em",
              }}
            >
              STATUS
            </TableCell>

            <TableCell
              align="right"
              sx={{
                fontWeight: 600,
                fontSize: "0.75rem",
                color: COLORS.table_header_text,
                py: 1.5,
                pr: 2.5,
                letterSpacing: "0.05em",
              }}
            >
              ACTIONS
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {items.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={8}
                sx={{
                  textAlign: "center",
                  py: 6,
                  color: COLORS.text_muted,
                  fontSize: "0.9rem",
                }}
              >
                No brands found matching the search criteria.
              </TableCell>
            </TableRow>
          ) : (
            items.map((row) => (
              <TableRow
                key={row.id}
                sx={{
                  borderBottom: `1px solid ${COLORS.table_row_border}`,
                  transition: "background-color 0.15s ease",
                  "&:hover": {
                    backgroundColor: COLORS.table_row_hover,
                  },
                }}
              >
                {/* S.No */}
                <TableCell sx={{ fontSize: "0.835rem", color: COLORS.text_secondary, py: 1.2 }}>
                  {row.sNo}
                </TableCell>

                {/* Brand Name */}
                <TableCell
                  sx={{
                    fontSize: "0.835rem",
                    color: COLORS.text_primary,
                    fontWeight: 600,
                    py: 1.2,
                  }}
                >
                  {row.brandName}
                </TableCell>

                {/* Brand Group */}
                <TableCell sx={{ fontSize: "0.835rem", color: COLORS.text_secondary, py: 1.2 }}>
                  {row.brandGroup}
                </TableCell>

                {/* Brand Category Name */}
                <TableCell sx={{ fontSize: "0.835rem", color: COLORS.text_secondary, py: 1.2 }}>
                  {row.brandCategoryName}
                </TableCell>

                {/* Active For */}
                <TableCell sx={{ fontSize: "0.835rem", color: COLORS.text_secondary, py: 1.2 }}>
                  {row.activeFor}
                </TableCell>

                {/* Created On */}
                <TableCell sx={{ fontSize: "0.835rem", color: COLORS.text_muted, py: 1.2 }}>
                  {row.createdOn}
                </TableCell>

                {/* Status Pill Badge */}
                <TableCell sx={{ py: 1.2 }}>
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      px: 1.4,
                      py: 0.35,
                      borderRadius: "12px",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      backgroundColor: row.status
                        ? COLORS.status_active_bg
                        : COLORS.status_inactive_bg,
                      color: row.status
                        ? COLORS.status_online
                        : COLORS.status_inactive_text,
                    }}
                  >
                    {row.status ? "Active" : "Inactive"}
                  </Box>
                </TableCell>

                {/* Actions */}
                <TableCell align="right" sx={{ py: 0.8, pr: 2 }}>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 0.5 }}>
                    <Tooltip title="View brand details" arrow>
                      <IconButton
                        size="small"
                        onClick={() => onView(row)}
                        sx={{
                          color: COLORS.action_icon,
                          p: 0.7,
                          "&:hover": {
                            color: COLORS.action_icon_hover,
                            backgroundColor: COLORS.hover_bg,
                          },
                        }}
                      >
                        <VisibilityOutlined sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Edit brand" arrow>
                      <IconButton
                        size="small"
                        onClick={() => onEdit(row)}
                        sx={{
                          color: COLORS.action_edit,
                          p: 0.7,
                          "&:hover": {
                            color: COLORS.action_edit_hover,
                            backgroundColor: COLORS.hover_bg,
                          },
                        }}
                      >
                        <EditOutlined sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title={row.status ? "Active (click to deactivate)" : "Inactive (click to activate)"} arrow>
                      <Switch
                        size="small"
                        checked={row.status}
                        onChange={() => onToggleStatus(row.id)}
                        sx={{
                          ml: 0.5,
                          "& .MuiSwitch-switchBase.Mui-checked": {
                            color: COLORS.primary,
                            "&:hover": {
                              backgroundColor: "rgba(2, 132, 199, 0.08)",
                            },
                          },
                          "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                            backgroundColor: COLORS.primary,
                          },
                        }}
                      />
                    </Tooltip>
                  </Box>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default BrandTable;
