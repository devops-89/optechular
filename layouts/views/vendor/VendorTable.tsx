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
  TableSortLabel,
} from "@mui/material";
import { VisibilityOutlined, EditOutlined } from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import { VendorItem } from "./types";

interface VendorTableProps {
  items: VendorItem[];
  sortOrder: "asc" | "desc";
  onSortToggle: () => void;
  onView: (item: VendorItem) => void;
  onEdit: (item: VendorItem) => void;
  onToggleStatus: (id: number) => void;
}

export default function VendorTable({
  items,
  sortOrder,
  onSortToggle,
  onView,
  onEdit,
  onToggleStatus,
}: VendorTableProps) {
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
      <Table sx={{ minWidth: 750 }}>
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
                width: 75,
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
                VENDOR NAME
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
              PHONE NO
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
              EMAIL ID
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
              BILLING METHOD
            </TableCell>

            <TableCell
              align="right"
              sx={{
                fontWeight: 600,
                fontSize: "0.75rem",
                color: COLORS.table_header_text,
                py: 1.5,
                pr: 2.5,
                width: 140,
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
                colSpan={6}
                sx={{
                  textAlign: "center",
                  py: 6,
                  color: COLORS.text_muted,
                  fontSize: "0.9rem",
                }}
              >
                No vendors found matching your search.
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
                <TableCell sx={{ fontSize: "0.835rem", color: COLORS.text_secondary, py: 1.4 }}>
                  {row.sNo}
                </TableCell>

                {/* Vendor Name */}
                <TableCell
                  sx={{
                    fontSize: "0.835rem",
                    color: COLORS.text_primary,
                    fontWeight: 600,
                    py: 1.4,
                  }}
                >
                  {row.vendorName}
                </TableCell>

                {/* Phone No */}
                <TableCell sx={{ fontSize: "0.835rem", color: COLORS.text_muted, py: 1.4 }}>
                  {row.phoneNo || "\u00A0"}
                </TableCell>

                {/* Email ID */}
                <TableCell sx={{ fontSize: "0.835rem", color: COLORS.text_muted, py: 1.4 }}>
                  {row.emailId || "\u00A0"}
                </TableCell>

                {/* Billing Method */}
                <TableCell sx={{ fontSize: "0.835rem", color: COLORS.text_secondary, py: 1.4 }}>
                  {row.billingMethod}
                </TableCell>

                {/* Actions: View, Edit, Switch */}
                <TableCell align="right" sx={{ py: 1, pr: 2 }}>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 0.5 }}>
                    <Tooltip title="View vendor details" arrow>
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

                    <Tooltip title="Edit vendor" arrow>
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

                    <Tooltip
                      title={row.status ? "Active (click to deactivate)" : "Inactive (click to activate)"}
                      arrow
                    >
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
}
