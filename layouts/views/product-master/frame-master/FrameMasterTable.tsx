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
} from "@mui/material";
import { VisibilityOutlined, EditOutlined } from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import { FrameMasterItem } from "./types";

interface FrameMasterTableProps {
  items: FrameMasterItem[];
  onView: (item: FrameMasterItem) => void;
  onEdit: (item: FrameMasterItem) => void;
  onToggleStatus: (id: number) => void;
}

const FrameMasterTable = ({
  items,
  onView,
  onEdit,
  onToggleStatus,
}: FrameMasterTableProps) => {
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
            <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem", color: COLORS.table_header_text, py: 1.5, letterSpacing: "0.05em" }}>
              S.NO
            </TableCell>
            <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem", color: COLORS.table_header_text, py: 1.5, letterSpacing: "0.05em" }}>
              BRAND NAME
            </TableCell>
            <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem", color: COLORS.table_header_text, py: 1.5, letterSpacing: "0.05em" }}>
              MODEL NO
            </TableCell>
            <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem", color: COLORS.table_header_text, py: 1.5, letterSpacing: "0.05em" }}>
              CATEGORY
            </TableCell>
            <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem", color: COLORS.table_header_text, py: 1.5, letterSpacing: "0.05em" }}>
              RIM TYPE
            </TableCell>
            <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem", color: COLORS.table_header_text, py: 1.5, letterSpacing: "0.05em" }}>
              CREATED ON
            </TableCell>
            <TableCell align="right" sx={{ fontWeight: 600, fontSize: "0.75rem", color: COLORS.table_header_text, py: 1.5, pr: 3, letterSpacing: "0.05em" }}>
              ACTIONS
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {items.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} sx={{ textAlign: "center", py: 6 }}>
                <Typography sx={{ color: COLORS.text_muted, fontSize: "0.875rem" }}>
                  No Frame Master records found matching your filters.
                </Typography>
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
                <TableCell sx={{ fontSize: "0.835rem", color: COLORS.text_secondary, py: 1.2 }}>
                  {row.sNo}
                </TableCell>
                <TableCell sx={{ fontSize: "0.835rem", color: COLORS.text_primary, fontWeight: 500, py: 1.2 }}>
                  {row.brandName}
                </TableCell>
                <TableCell sx={{ fontSize: "0.835rem", color: COLORS.text_primary, py: 1.2 }}>
                  {row.modelNo}
                </TableCell>
                <TableCell sx={{ fontSize: "0.835rem", color: COLORS.text_secondary, py: 1.2 }}>
                  {row.category}
                </TableCell>
                <TableCell sx={{ fontSize: "0.835rem", color: COLORS.text_secondary, py: 1.2 }}>
                  {row.rimType}
                </TableCell>
                <TableCell sx={{ fontSize: "0.835rem", color: COLORS.text_muted, py: 1.2 }}>
                  {row.createdOn}
                </TableCell>
                <TableCell align="right" sx={{ py: 0.8, pr: 2 }}>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 0.5 }}>
                    <Tooltip title="View details" arrow>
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

                    <Tooltip title="Edit item" arrow>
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

export default FrameMasterTable;
