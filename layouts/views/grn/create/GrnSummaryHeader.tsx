"use client";

import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import { COLORS } from "@/utils/enum";
import { GrnFormData } from "./types";

interface GrnSummaryHeaderProps {
  formData: GrnFormData;
}

export default function GrnSummaryHeader({ formData }: GrnSummaryHeaderProps) {
  // Format ISO date YYYY-MM-DD to DD/MM/YYYY
  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return "-";
    if (dateStr.includes("/")) return dateStr;
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dateStr;
  };

  const details = [
    {
      label: "Vendor Name",
      value: formData.vendorName || "-",
      bold: true,
    },
    {
      label: "Mobile Number",
      value: formData.mobileNumber || "",
    },
    {
      label: "Address",
      value: formData.address || "-",
    },
    {
      label: "GST Number",
      value: formData.gstNumber || "-",
    },
    {
      label: "Document No",
      value: formData.documentNo || "-",
    },
    {
      label: "Document Date",
      value: formatDisplayDate(formData.documentDate),
    },
  ];

  return (
    <Box
      sx={{
        py: 2.5,
        px: 1,
        mb: 3,
        borderBottom: `1px solid ${COLORS.sidebar_border_light}`,
      }}
    >
      <Grid container spacing={3}>
        {details.map((item, index) => (
          <Grid
            key={index}
            size={{ xs: 12, sm: 6, md: 4, lg: 2 }}
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 0.6,
            }}
          >
            <Typography
              sx={{
                fontSize: "0.82rem",
                color: COLORS.text_secondary,
                fontWeight: 600,
              }}
            >
              {item.label}
            </Typography>
            <Typography
              sx={{
                fontSize: "0.875rem",
                color: item.bold ? COLORS.text_primary : COLORS.text_muted,
                fontWeight: item.bold ? 700 : 500,
                wordBreak: "break-word",
                lineHeight: 1.35,
              }}
            >
              {item.value || "\u00A0"}
            </Typography>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
