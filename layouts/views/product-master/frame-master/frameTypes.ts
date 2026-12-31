export type FrameCategory =
  | "Optical Frame"
  | "Sunglass Frame"
  | "Kids Frame"
  | "Reading Frame"
  | "Sports Frame";

export type FrameType = "Full Rim" | "Half Rim" | "Rimless";

export type FrameMaterial =
  | "Metal"
  | "Plastic"
  | "Acetate"
  | "Titanium"
  | "TR90"
  | "Stainless Steel"
  | "Combination";

export type FrameShape =
  | "Rectangle"
  | "Round"
  | "Square"
  | "Oval"
  | "Cat Eye"
  | "Aviator"
  | "Wayfarer"
  | "Other";

export type FrameGender = "Men" | "Women" | "Unisex" | "Kids";

export interface FrameVariant {
  id: string;
  frameId: string;
  colour: string;
  size: string;
  sku: string;
  barcode: string;
  purchasePrice: number;
  sellingPrice: number;
  stockQuantity: number;
}

export interface FrameInventoryLog {
  id: string;
  frameId: string;
  variantSku?: string;
  type: "Opening Stock" | "Stock Inward" | "Stock Outward" | "Adjustment";
  quantity: number;
  previousStock: number;
  newStock: number;
  warehouse: string;
  notes: string;
  createdAt: string;
}

export interface FrameRecord {
  id: string;
  // Step 1: Basic Information
  name: string;
  sku: string;
  brand: string;
  category: FrameCategory;
  modelNumber: string;
  description: string;
  status: boolean;

  // Step 2: Frame Specifications
  frameType: FrameType;
  material: FrameMaterial;
  shape: FrameShape;
  colour: string;
  gender: FrameGender;
  size: string;
  lensWidth: number;
  bridgeWidth: number;
  templeLength: number;

  // Step 3: Pricing & Inventory
  purchasePrice: number;
  sellingPrice: number;
  mrp: number;
  wholesalePrice: number;
  gstRate: number;
  openingStock: number;
  availableStock: number;
  minimumStock: number;
  supplier: string;
  warehouseLocation: string;

  // Variants & Inventory History
  variants: FrameVariant[];
  inventoryLogs: FrameInventoryLog[];

  createdOn: string;
  updatedOn: string;
}

export const FRAME_CATEGORIES: FrameCategory[] = [
  "Optical Frame",
  "Sunglass Frame",
  "Kids Frame",
  "Reading Frame",
  "Sports Frame",
];

export const FRAME_TYPES: FrameType[] = ["Full Rim", "Half Rim", "Rimless"];

export const FRAME_MATERIALS: FrameMaterial[] = [
  "Metal",
  "Plastic",
  "Acetate",
  "Titanium",
  "TR90",
  "Stainless Steel",
  "Combination",
];

export const FRAME_SHAPES: FrameShape[] = [
  "Rectangle",
  "Round",
  "Square",
  "Oval",
  "Cat Eye",
  "Aviator",
  "Wayfarer",
  "Other",
];

export const FRAME_GENDERS: FrameGender[] = ["Men", "Women", "Unisex", "Kids"];

export const FRAME_BRANDS = [
  "Ray-Ban",
  "Oakley",
  "Akila",
  "Armani Exchange",
  "Gucci",
  "Prada",
  "Titan Eye+",
];

export const FRAME_SUPPLIERS = [
  "VisionCare Optical Distributors",
  "Luxottica India Pvt. Ltd.",
  "Apex Eyewear Trading",
  "OptiPrime Global Imports",
];

export const FRAME_GST_RATES = [0, 5, 12, 18, 28];

export function formatINR(amount: number): string {
  return `₹${Number(amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
