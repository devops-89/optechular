import { VendorItem, ProductType, GrnFormData } from "./types";

export const SAMPLE_VENDORS: VendorItem[] = [
  {
    id: "v-1",
    name: "DHANSRI ENTERPRISES",
    mobile: "",
    address: "D-7 SECTOR 80 Unnamed Road GAUTAM BUDDHA NAGAR",
    gstNumber: "09AAOFD6138Q1ZL",
    email: "contact@dhansri.com",
    contactPerson: "Rajesh Kumar",
  },
  {
    id: "v-2",
    name: "RAY-BAN INDIA PVT LTD",
    mobile: "+91 98112 34567",
    address: "DLF Cyber City, Tower B, Phase II, Gurugram, Haryana",
    gstNumber: "06AAACR1234F1Z8",
    email: "orders@rayban-india.com",
    contactPerson: "Amit Sharma",
  },
  {
    id: "v-3",
    name: "ESSILOR INDIA PVT LTD",
    mobile: "+91 80 4111 2222",
    address: "No. 71/1, Brigade Software Park, Bangalore, Karnataka",
    gstNumber: "29AABCE5678G1ZQ",
    email: "support@essilor.in",
    contactPerson: "Priya Nair",
  },
  {
    id: "v-4",
    name: "LUXOTTICA INDIA EYEWEAR",
    mobile: "+91 124 4567890",
    address: "DLF Epitome, Building 5, Cyber City, Gurgaon",
    gstNumber: "06AAACL8890K1ZP",
    email: "inquiries@luxottica.com",
    contactPerson: "Vikas Malhotra",
  },
  {
    id: "v-5",
    name: "SAFILO INDIA EYEWEAR",
    mobile: "+91 22 6677 8899",
    address: "Andheri Kurla Road, Andheri East, Mumbai, Maharashtra",
    gstNumber: "27AAACS4321D1Z1",
    email: "sales@safilo.in",
    contactPerson: "Sunil Verma",
  },
];

export const PRODUCT_CATEGORIES: ProductType[] = [
  "Optical Lens",
  "Frame/Sunglass",
  "Accessories",
  "Contact Lens",
  "Services",
  "Frame/Sunglass_Rx",
  "Accompaniments",
];

export const SAMPLE_BARCODE_CATALOGUE = [
  {
    barcode: "8901234567890",
    sku: "0AN-4178-54-1000",
    productName: "Arnette Fastball Shiny Black 54",
    category: "Frame/Sunglass",
    rate: 2150,
    taxPercent: 12,
  },
  {
    barcode: "8907654321098",
    sku: "RB-3025-58-001",
    productName: "Ray-Ban Aviator Classic Gold G-15",
    category: "Frame/Sunglass",
    rate: 4890,
    taxPercent: 12,
  },
  {
    barcode: "8904567890123",
    sku: "ES-CRIZAL-1.6-UV",
    productName: "Essilor Crizal Prevencia 1.6 Single Vision",
    category: "Optical Lens",
    rate: 1650,
    taxPercent: 12,
  },
  {
    barcode: "8909876543210",
    sku: "AC-OASYS-HYDRACLEAR",
    productName: "Acuvue Oasys with Hydraclear Plus (6 Pack)",
    category: "Contact Lens",
    rate: 1200,
    taxPercent: 12,
  },
  {
    barcode: "8901122334455",
    sku: "CLEAN-KIT-MICRO-50",
    productName: "Anti-Fog Lens Cleaning Solution & Microfiber Cloth",
    category: "Accessories",
    rate: 180,
    taxPercent: 18,
  },
];

export const INITIAL_GRN_FORM_DATA: GrnFormData = {
  vendorId: "v-1",
  vendorName: "DHANSRI ENTERPRISES",
  mobileNumber: "",
  address: "D-7 SECTOR 80 Unnamed Road GAUTAM BUDDHA NAGAR",
  gstNumber: "09AAOFD6138Q1ZL",
  documentNo: "XYUI",
  documentDate: "2026-09-02",
  billingMethod: "Invoice",
  againstPO: "No",
  poNumber: "",
  productType: "Frame/Sunglass",
  entryMode: "Combined Entry",
  items: [],
};
