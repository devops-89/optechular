"use client";

import React from "react";
import Wrapper from "../../components/Wrapper";
import { Box, Card, Typography, Chip } from "@mui/material";
import {
  TrendingUpRounded,
  PeopleAltRounded,
  ReceiptRounded,
  Inventory2Rounded,
} from "@mui/icons-material";

const STATS = [
  {
    label: "Total Orders",
    value: "1,248",
    change: "+12.5%",
    icon: <TrendingUpRounded sx={{ color: "#0284c7", fontSize: 20 }} />,
    iconBg: "#f0f9ff",
  },
  {
    label: "Active Customers",
    value: "856",
    change: "+8.2%",
    icon: <PeopleAltRounded sx={{ color: "#7c3aed", fontSize: 20 }} />,
    iconBg: "#f5f3ff",
  },
  {
    label: "Invoices Pending",
    value: "24",
    change: "-3.1%",
    icon: <ReceiptRounded sx={{ color: "#059669", fontSize: 20 }} />,
    iconBg: "#ecfdf5",
  },
  {
    label: "Stock Items",
    value: "3,490",
    change: "+4.6%",
    icon: <Inventory2Rounded sx={{ color: "#d97706", fontSize: 20 }} />,
    iconBg: "#fffbeb",
  },
];

const Dashboard = () => {
  return (
    <Wrapper>
      <Box sx={{ maxWidth: 1200, mx: "auto" }}>
        {/* Welcome Banner */}
        <Card
          elevation={0}
          sx={{
            p: 3,
            mb: 3,
            borderRadius: "14px",
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.04)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Box>
            <Chip
              label="ERP Workspace"
              size="small"
              sx={{
                mb: 1.2,
                backgroundColor: "#f0f9ff",
                color: "#0284c7",
                fontWeight: 600,
                fontSize: "0.72rem",
                border: "1px solid #bae6fd",
              }}
            />
            <Typography variant="h5" sx={{ fontWeight: 700, color: "#0f172a", letterSpacing: "-0.01em" }}>
              Welcome back, Admin
            </Typography>
            <Typography variant="body2" sx={{ color: "#64748b", mt: 0.4 }}>
              Here is an overview of your Optechular optical inventory and operations today.
            </Typography>
          </Box>
        </Card>

        {/* Quick Stats Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" },
            gap: 2,
          }}
        >
          {STATS.map((stat, idx) => (
            <Card
              key={idx}
              elevation={0}
              sx={{
                p: 2.2,
                borderRadius: "12px",
                backgroundColor: "#ffffff",
                border: "1px solid #e2e8f0",
                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.04)",
                transition: "all 0.2s ease",
                "&:hover": {
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)",
                  borderColor: "#cbd5e1",
                },
              }}
            >
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1.2 }}>
                <Typography sx={{ color: "#64748b", fontSize: "0.82rem", fontWeight: 500 }}>
                  {stat.label}
                </Typography>
                <Box
                  sx={{
                    p: 0.8,
                    borderRadius: "8px",
                    backgroundColor: stat.iconBg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {stat.icon}
                </Box>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 700, color: "#0f172a", mb: 0.4 }}>
                {stat.value}
              </Typography>
              <Typography sx={{ fontSize: "0.75rem", color: stat.change.startsWith("+") ? "#059669" : "#dc2626", fontWeight: 500 }}>
                {stat.change} vs last month
              </Typography>
            </Card>
          ))}
        </Box>
      </Box>
    </Wrapper>
  );
};

export default Dashboard;
