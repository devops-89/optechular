export type LensCategory =
  | "Prescription Lens"
  | "Non-Prescription Lens"
  | "Sunglass Lens"
  | "Contact Lens";

export type LensType =
  | "Single Vision"
  | "Bifocal"
  | "Progressive"
  | "Photochromic"
  | "Blue Cut"
  | "Reading Lens"
  | "Computer Lens"
  | "Other";

export type LensMaterial = "Plastic" | "Polycarbonate" | "Trivex" | "Glass";

export type LensIndex = "1.50" | "1.56" | "1.59" | "1.60" | "1.67" | "1.74";

export type LensDesign = "Spherical" | "Aspherical" | "Double Aspherical";

export type LensCoating =
  | "Anti-Reflection"
  | "Blue Cut"
  | "UV Protection"
  | "Scratch Resistant"
  | "Anti-Glare"
  | "Hydrophobic"
  | "Oleophobic"
  | "Photochromic"
  | "Mirror Coating"
  | "Hard Coating";

export type LensStatus = "Active" | "Inactive";

export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock";

export type StockMovementType =
  | "Stock Inward"
  | "Stock Outward"
  | "Stock Adjustment"
  | "Purchase Stock Entry"
  | "Sales Stock Deduction"
  | "Purchase Return"
  | "Sales Return"
  | "Damaged Stock"
  | "Stock Transfer";

export type PowerStep = 0.25 | 0.5 | 1.0;

export interface ProductBrand {
  id: string;
  name: string;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  gstNumber: string;
}

export interface ProductImage {
  id: string;
  url: string;
  name: string;
  isPrimary?: boolean;
}

export interface ProductDocument {
  id: string;
  name: string;
  type: "Technical Specification" | "Warranty";
  size: string;
  uploadedAt: string;
  url?: string;
}

export interface LensPowerConfiguration {
  sphMin: number;
  sphMax: number;
  sphStep: PowerStep;
  cylMin: number;
  cylMax: number;
  cylStep: PowerStep;
  addMin: number;
  addMax: number;
  addStep: PowerStep;
  axisSupport: boolean;
  prismSupport: boolean;
}

export interface LensPricing {
  purchasePrice: number;
  sellingPrice: number;
  wholesalePrice: number;
  mrp: number;
  gstRate: number;
  discount: number;
  additionalCharges: number;
}

export interface LensInventoryInfo {
  openingStock: number;
  availableStock: number;
  minimumStockLevel: number;
  reorderLevel: number;
  warehouseLocation: string;
  supplierId: string;
  batchNumber: string;
  stockUnit: "Pair" | "Box" | "Piece";
  trackByVariant: boolean;
}

export interface LensVariant {
  id: string;
  lensId: string;
  variantSku: string;
  sph: number;
  cyl: number;
  axis?: number;
  add?: number;
  diameter: number;
  barcode: string;
  purchasePrice: number;
  sellingPrice: number;
  stockQuantity: number;
  minimumStock: number;
  status: LensStatus;
}

export interface InventoryTransaction {
  id: string;
  lensId: string;
  variantId?: string;
  variantSku?: string;
  type: StockMovementType;
  quantity: number;
  previousStock: number;
  newStock: number;
  referenceNo: string;
  warehouse: string;
  notes: string;
  createdBy: string;
  createdAt: string;
}

export interface PurchaseHistoryRecord {
  id: string;
  lensId: string;
  poNumber: string;
  supplierName: string;
  date: string;
  quantity: number;
  unitCost: number;
  totalAmount: number;
  status: "Received" | "Partial" | "Returned";
}

export interface SalesHistoryRecord {
  id: string;
  lensId: string;
  invoiceNo: string;
  customerName: string;
  date: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  status: "Completed" | "Returned";
}

export interface Lens {
  id: string;
  name: string;
  sku: string;
  barcode: string;
  brandId: string;
  brandName: string;
  category: LensCategory;
  lensType: LensType;
  modelSeries: string;
  description: string;
  imageUrl: string;
  status: LensStatus;

  // Technical Specifications
  material: LensMaterial;
  index: LensIndex;
  design: LensDesign;
  colour: string;
  diameter: number;
  baseCurve: number;
  uvProtection: string;
  manufacturer: string;
  countryOfOrigin: string;

  // Power Configuration (separate from customer prescriptions)
  powerConfig: LensPowerConfiguration;

  // Coatings & Features
  coatings: LensCoating[];

  // Pricing
  pricing: LensPricing;

  // Inventory
  inventory: LensInventoryInfo;

  // Media & Docs
  images: ProductImage[];
  documents: ProductDocument[];

  // Variants
  variants: LensVariant[];

  // History
  transactions: InventoryTransaction[];
  purchaseHistory: PurchaseHistoryRecord[];
  salesHistory: SalesHistoryRecord[];

  createdAt: string;
  updatedAt: string;
}

export const LENS_CATEGORIES: LensCategory[] = [
  "Prescription Lens",
  "Non-Prescription Lens",
  "Sunglass Lens",
  "Contact Lens",
];

export const LENS_TYPES: LensType[] = [
  "Single Vision",
  "Bifocal",
  "Progressive",
  "Photochromic",
  "Blue Cut",
  "Reading Lens",
  "Computer Lens",
  "Other",
];

export const LENS_MATERIALS: LensMaterial[] = [
  "Plastic",
  "Polycarbonate",
  "Trivex",
  "Glass",
];

export const LENS_INDICES: LensIndex[] = [
  "1.50",
  "1.56",
  "1.59",
  "1.60",
  "1.67",
  "1.74",
];

export const LENS_DESIGNS: LensDesign[] = [
  "Spherical",
  "Aspherical",
  "Double Aspherical",
];

export const LENS_COATINGS: LensCoating[] = [
  "Anti-Reflection",
  "Blue Cut",
  "UV Protection",
  "Scratch Resistant",
  "Anti-Glare",
  "Hydrophobic",
  "Oleophobic",
  "Photochromic",
  "Mirror Coating",
  "Hard Coating",
];

export const POWER_STEPS: PowerStep[] = [0.25, 0.5, 1.0];

export const STOCK_MOVEMENT_TYPES: StockMovementType[] = [
  "Stock Inward",
  "Stock Outward",
  "Stock Adjustment",
  "Purchase Stock Entry",
  "Sales Stock Deduction",
  "Purchase Return",
  "Sales Return",
  "Damaged Stock",
  "Stock Transfer",
];

export const GST_RATES = [0, 5, 12, 18, 28];

export function deriveStockStatus(available: number, minStock: number): StockStatus {
  if (available <= 0) return "Out of Stock";
  if (available <= minStock) return "Low Stock";
  return "In Stock";
}

export function formatCurrency(amount: number): string {
  return `₹${Number(amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatPower(value?: number): string {
  if (value === undefined || value === null || Number.isNaN(value)) return "—";
  return `${value > 0 ? "+" : ""}${value.toFixed(2)}`;
}
