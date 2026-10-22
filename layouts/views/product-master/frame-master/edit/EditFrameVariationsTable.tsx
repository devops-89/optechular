"use client";

import React from "react";
import {
  Box,
  Typography,
  Button,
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
} from "@mui/material";
import { AddRounded, EditOutlined, DeleteOutlineRounded } from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import { FrameVariation } from "./types";

interface EditFrameVariationsTableProps {
  variations: FrameVariation[];
  onAddVariation: () => void;
  onEditVariation: (variation: FrameVariation) => void;
  onDeleteVariation: (id: number) => void;
  onToggleStatus: (id: number) => void;
}

const EditFrameVariationsTable = ({
  variations,
  onAddVariation,
  onEditVariation,
  onDeleteVariation,
  onToggleStatus,
}: EditFrameVariationsTableProps) => {
  return (
    <Box sx={{ mb: 4 }}>
      {/* Variations Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 2,
          mb: 2,
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 700,
            color: COLORS.text_primary,
            fontSize: "1.05rem",
          }}
        >
          Variations
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddRounded sx={{ fontSize: 18 }} />}
          onClick={onAddVariation}
          sx={{
            backgroundColor: COLORS.primary,
            color: COLORS.white,
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.825rem",
            borderRadius: "8px",
            px: 2,
            py: 0.7,
            boxShadow: `0 2px 8px ${COLORS.primary_glow}`,
            "&:hover": {
              backgroundColor: COLORS.primary_hover,
            },
          }}
        >
          Add Variation
        </Button>
      </Box>

      {/* Variations Table */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          borderRadius: "10px",
          border: `1px solid ${COLORS.table_border}`,
          backgroundColor: COLORS.white,
          overflowX: "auto",
        }}
      >
        <Table sx={{ minWidth: 980 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: COLORS.table_header_bg }}>
              <TableCell sx={{ fontSize: "0.72rem", fontWeight: 700, color: COLORS.table_header_text, py: 1.2 }}>
                S.NO
              </TableCell>
              <TableCell sx={{ fontSize: "0.72rem", fontWeight: 700, color: COLORS.table_header_text, py: 1.2 }}>
                COLOUR CODE
              </TableCell>
              <TableCell sx={{ fontSize: "0.72rem", fontWeight: 700, color: COLORS.table_header_text, py: 1.2 }}>
                SIZE
              </TableCell>
              <TableCell sx={{ fontSize: "0.72rem", fontWeight: 700, color: COLORS.table_header_text, py: 1.2 }}>
                FRAME FRONT COLOUR
              </TableCell>
              <TableCell sx={{ fontSize: "0.72rem", fontWeight: 700, color: COLORS.table_header_text, py: 1.2 }}>
                SKU
              </TableCell>
              <TableCell sx={{ fontSize: "0.72rem", fontWeight: 700, color: COLORS.table_header_text, py: 1.2 }}>
                BARCODE
              </TableCell>
              <TableCell sx={{ fontSize: "0.72rem", fontWeight: 700, color: COLORS.table_header_text, py: 1.2 }}>
                SRP
              </TableCell>
              <TableCell sx={{ fontSize: "0.72rem", fontWeight: 700, color: COLORS.table_header_text, py: 1.2 }}>
                BUYING PRICES
              </TableCell>
              <TableCell sx={{ fontSize: "0.72rem", fontWeight: 700, color: COLORS.table_header_text, py: 1.2 }}>
                SELLING PRICES
              </TableCell>
              <TableCell align="right" sx={{ fontSize: "0.72rem", fontWeight: 700, color: COLORS.table_header_text, py: 1.2, pr: 2.5 }}>
                ACTIONS
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {variations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={10} sx={{ textAlign: "center", py: 4, color: COLORS.text_muted, fontSize: "0.85rem" }}>
                  No variations added yet. Click &quot;Add Variation&quot; to add one.
                </TableCell>
              </TableRow>
            ) : (
              variations.map((v) => (
                <TableRow
                  key={v.id}
                  sx={{
                    borderBottom: `1px solid ${COLORS.table_row_border}`,
                    "&:hover": { backgroundColor: COLORS.table_row_hover },
                  }}
                >
                  <TableCell sx={{ fontSize: "0.825rem", color: COLORS.text_secondary, py: 1.2 }}>
                    {v.sNo}
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.825rem", color: COLORS.text_primary, py: 1.2 }}>
                    {v.colourCode}
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.825rem", color: COLORS.text_secondary, py: 1.2 }}>
                    {v.size}
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.825rem", color: COLORS.text_primary, fontWeight: 500, py: 1.2 }}>
                    {v.frameFrontColour}
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.825rem", color: COLORS.text_secondary, py: 1.2 }}>
                    {v.sku}
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.825rem", color: COLORS.text_secondary, py: 1.2 }}>
                    {v.barcode}
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.825rem", color: COLORS.text_primary, py: 1.2 }}>
                    {v.srp}
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.825rem", py: 1.2 }}>
                    <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
                      <Typography sx={{ fontSize: "0.8rem", color: COLORS.text_secondary }}>
                        {v.buyingPriceLocation}
                      </Typography>
                      <Typography sx={{ fontSize: "0.8rem", color: COLORS.text_primary, fontWeight: 500 }}>
                        {v.buyingPrice}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.825rem", py: 1.2 }}>
                    <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
                      <Typography sx={{ fontSize: "0.8rem", color: COLORS.text_secondary }}>
                        {v.sellingPriceLocation}
                      </Typography>
                      <Typography sx={{ fontSize: "0.8rem", color: COLORS.text_primary, fontWeight: 500 }}>
                        {v.sellingPrice}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell align="right" sx={{ py: 0.8, pr: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 0.5 }}>
                      <Tooltip title="Edit Variation" arrow>
                        <IconButton
                          size="small"
                          onClick={() => onEditVariation(v)}
                          sx={{
                            color: COLORS.action_edit,
                            p: 0.6,
                            "&:hover": { color: COLORS.action_edit_hover, backgroundColor: COLORS.hover_bg },
                          }}
                        >
                          <EditOutlined sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title={v.status ? "Active (click to deactivate)" : "Inactive (click to activate)"} arrow>
                        <Switch
                          size="small"
                          checked={v.status}
                          onChange={() => onToggleStatus(v.id)}
                          sx={{
                            "& .MuiSwitch-switchBase.Mui-checked": {
                              color: COLORS.primary,
                            },
                            "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                              backgroundColor: COLORS.primary,
                            },
                          }}
                        />
                      </Tooltip>

                      <Tooltip title="Delete Variation" arrow>
                        <IconButton
                          size="small"
                          onClick={() => onDeleteVariation(v.id)}
                          sx={{
                            color: COLORS.error,
                            p: 0.6,
                            "&:hover": { backgroundColor: COLORS.error_bg_hover },
                          }}
                        >
                          <DeleteOutlineRounded sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default EditFrameVariationsTable;
