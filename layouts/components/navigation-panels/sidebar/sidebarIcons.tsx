import React from "react";
import {
  DashboardRounded,
  PeopleAltRounded,
  RemoveRedEyeRounded,
  ShoppingCartRounded,
  ReceiptRounded,
  Inventory2Rounded,
  TrendingUpRounded,
  ShoppingBagRounded,
  MoveToInboxRounded,
  FactCheckRounded,
  AssignmentReturnRounded,
  StorefrontRounded,
  SwapHorizRounded,
  ChecklistRounded,
  BarChartRounded,
  LocalShippingRounded,
  CardGiftcardRounded,
  LocalOfferRounded,
  AccountBalanceWalletRounded,
  MenuBookRounded,
  CategoryRounded,
} from "@mui/icons-material";

export const MENU_ICONS: Record<string, React.ReactElement> = {
  Dashboard: <DashboardRounded sx={{ fontSize: 19 }} />,
  Customer: <PeopleAltRounded sx={{ fontSize: 19 }} />,
  Prescription: <RemoveRedEyeRounded sx={{ fontSize: 19 }} />,
  Orders: <ShoppingCartRounded sx={{ fontSize: 19 }} />,
  Invoice: <ReceiptRounded sx={{ fontSize: 19 }} />,
  "Search Stock": <Inventory2Rounded sx={{ fontSize: 19 }} />,
  Sales: <TrendingUpRounded sx={{ fontSize: 19 }} />,
  "Purchase Order": <ShoppingBagRounded sx={{ fontSize: 19 }} />,
  GRN: <MoveToInboxRounded sx={{ fontSize: 19 }} />,
  "GRN PO": <FactCheckRounded sx={{ fontSize: 19 }} />,
  "Purchase Return": <AssignmentReturnRounded sx={{ fontSize: 19 }} />,
  Vendor: <StorefrontRounded sx={{ fontSize: 19 }} />,
  "Stock Transfer": <SwapHorizRounded sx={{ fontSize: 19 }} />,
  "Stock Audit": <ChecklistRounded sx={{ fontSize: 19 }} />,
  Reports: <BarChartRounded sx={{ fontSize: 19 }} />,
  "Order Tracking": <LocalShippingRounded sx={{ fontSize: 19 }} />,
  "Gift Voucher": <CardGiftcardRounded sx={{ fontSize: 19 }} />,
  Offer: <LocalOfferRounded sx={{ fontSize: 19 }} />,
  "Expense Tracking": <AccountBalanceWalletRounded sx={{ fontSize: 19 }} />,
  "Ledger Entries": <MenuBookRounded sx={{ fontSize: 19 }} />,
  "Product Master": <CategoryRounded sx={{ fontSize: 19 }} />,
};

export const getMenuIcon = (label: string): React.ReactElement => {
  return MENU_ICONS[label] || <CategoryRounded sx={{ fontSize: 19 }} />;
};
