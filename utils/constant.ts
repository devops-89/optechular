export const SIDEBAR_LINKS = [
  {
    label: "Dashboard",
    url: "/dashboard",
  },
  {
    label: "Customer",
    url: "/dashboard/customers",
  },
  {
    label: "Prescription",
    url: "/dashboard/prescription",
  },
  {
    label: "Orders",
    url: "/dashboard/orders",
  },
  {
    label: "Invoice",
    subModules: [
      {
        label: "View Invoices",
        url: "/dashboard/invoices",
      },
      {
        label: "Create Invoice",
        url: "/dashboard/invoices/create",
      },
    ],
  },
  {
    label: "Search Stock",
    subModules: [
      {
        label: "Frames",
        url: "/dashboard/search-stock/frames",
      },
      {
        label: "Contact Lenses",
        url: "/dashboard/search-stock/contact-lenses",
      },

      {
        label: "Accessories",
        url: "/dashboard/search-stock/accessories",
      },
    ],
  },
  {
    label: "Sales",
    url: "/dashboard/sales",
  },
  {
    label: "Purchase Order",
    url: "/dashboard/orders",
  },
  {
    label: "GRN",
    subModules: [
      {
        label: "New GRN",
        url: "/dashboard/grn/create",
      },
      {
        label: "Convert DC",
        url: "/dashboard/grn/convert-dc",
      },
    ],
  },
  {
    label: "GRN PO",
    subModules: [
      {
        label: "",
        url: "",
      },
    ],
  },
  {
    label: "Purchase Return",
    subModules: [
      {
        label: "",
        url: "",
      },
    ],
  },
  {
    label: "Vendor",
    url: "/dashboard/vendor",
  },
  {
    label: "Stock Transfer",
    subModules: [
      {
        label: "",
        url: "",
      },
    ],
  },
  {
    label: "Stock Audit",
    subModules: [
      {
        label: "",
        url: "",
      },
    ],
  },
  {
    label: "Reports",
    subModules: [
      {
        label: "",
        url: "",
      },
    ],
  },
  {
    label: "Order Tracking",
    subModules: [
      {
        label: "",
        url: "",
      },
    ],
  },
  {
    label: "Gift Voucher",
    subModules: [
      {
        label: "",
        url: "",
      },
    ],
  },
  {
    label: "Offer",
    subModules: [
      {
        label: "",
        url: "",
      },
    ],
  },
  {
    label: "Expense Tracking",
    subModules: [
      {
        label: "",
        url: "",
      },
    ],
  },
  {
    label: "Ledger Entries",
    subModules: [
      {
        label: "",
        url: "",
      },
    ],
  },
  {
    label: "Product Master",
    subModules: [
      {
        label: "Brand",
        url: "/dashboard/product-master/brand",
      },
      {
        label: "Frame Master",
        url: "/dashboard/product-master/frame-master",
      },
      {
        label: "Accessory Master",
        url: "/dashboard/product-master/accessory-master",
      },
      {
        label: "Contact Lens Master",
        url: "/dashboard/product-master/contact-lens-master",
      },
    ],
  },
  {
    label: "Other Masters",
    subModules: [
      {
        label: "Customer Group",
        url: "/dashboard/other-masters/customer-group",
      },
      {
        label: "Sales Person",
        url: "/dashboard/other-masters/sales-person",
      },
      {
        label: "Bank Master",
        url: "/dashboard/other-masters/bank-master",
      },
      {
        label: "Bank Details",
        url: "/dashboard/other-masters/bank-details",
      },
      {
        label: "Brand Category",
        url: "/dashboard/other-masters/brand-category",
      },
      {
        label: "Variation Master",
        url: "/dashboard/other-masters/variation-master",
      },
      {
        label: "Frame Shape Master",
        url: "/dashboard/other-masters/frame-shape-master",
      },
      {
        label: "Material Master",
        url: "/dashboard/other-masters/material-master",
      },
      {
        label: "Brand Group",
        url: "/dashboard/other-masters/brand-group",
      },
      {
        label: "Payment Master",
        url: "/dashboard/other-masters/payment-master",
      },
    ],
  },
];

export const sidebarLinks = SIDEBAR_LINKS;
export default SIDEBAR_LINKS;
