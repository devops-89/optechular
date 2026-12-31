import { create } from "zustand";
import { FrameInventoryLog, FrameRecord, FrameVariant } from "./frameTypes";

const nowStr = () => {
  const d = new Date();
  return `${d.toISOString().split("T")[0]} ${d.toTimeString().slice(0, 5)}`;
};

const INITIAL_FRAMES: FrameRecord[] = [
  {
    id: "fr-1",
    name: "Ray-Ban Classic Wayfarer",
    sku: "RB-2140-WAY",
    brand: "Ray-Ban",
    category: "Sunglass Frame",
    modelNumber: "RB2140",
    description: "Iconic acetate wayfarer sunglass frame with sculpted temples.",
    status: true,
    frameType: "Full Rim",
    material: "Acetate",
    shape: "Wayfarer",
    colour: "Black",
    gender: "Unisex",
    size: "50-22-150",
    lensWidth: 50,
    bridgeWidth: 22,
    templeLength: 150,
    purchasePrice: 4200,
    sellingPrice: 7990,
    mrp: 9490,
    wholesalePrice: 5900,
    gstRate: 18,
    openingStock: 24,
    availableStock: 24,
    minimumStock: 6,
    supplier: "Luxottica India Pvt. Ltd.",
    warehouseLocation: "Mumbai Main Warehouse",
    variants: [
      {
        id: "fv-101",
        frameId: "fr-1",
        colour: "Shiny Black",
        size: "50-22-150",
        sku: "RB-2140-BLK-50",
        barcode: "805289126577",
        purchasePrice: 4200,
        sellingPrice: 7990,
        stockQuantity: 14,
      },
      {
        id: "fv-102",
        frameId: "fr-1",
        colour: "Tortoise Brown",
        size: "54-18-150",
        sku: "RB-2140-TRT-54",
        barcode: "805289126638",
        purchasePrice: 4350,
        sellingPrice: 8290,
        stockQuantity: 10,
      },
    ],
    inventoryLogs: [
      {
        id: "flog-1",
        frameId: "fr-1",
        type: "Opening Stock",
        quantity: 24,
        previousStock: 0,
        newStock: 24,
        warehouse: "Mumbai Main Warehouse",
        notes: "Initial frame inventory initialized",
        createdAt: "2026-11-05 10:00",
      },
    ],
    createdOn: "2026-11-05",
    updatedOn: "2026-11-05",
  },
  {
    id: "fr-2",
    name: "Oakley Airdrop Rectangle",
    sku: "OAK-OX8046-REC",
    brand: "Oakley",
    category: "Optical Frame",
    modelNumber: "OX8046",
    description: "Lightweight TR90 optical frame built for daily durability.",
    status: true,
    frameType: "Full Rim",
    material: "TR90",
    shape: "Rectangle",
    colour: "Satin Black",
    gender: "Men",
    size: "55-18-143",
    lensWidth: 55,
    bridgeWidth: 18,
    templeLength: 143,
    purchasePrice: 3600,
    sellingPrice: 6800,
    mrp: 7900,
    wholesalePrice: 5100,
    gstRate: 12,
    openingStock: 16,
    availableStock: 16,
    minimumStock: 5,
    supplier: "Luxottica India Pvt. Ltd.",
    warehouseLocation: "Bengaluru Hub",
    variants: [
      {
        id: "fv-201",
        frameId: "fr-2",
        colour: "Satin Black",
        size: "55-18-143",
        sku: "OAK-OX8046-SBK-55",
        barcode: "700285889123",
        purchasePrice: 3600,
        sellingPrice: 6800,
        stockQuantity: 10,
      },
      {
        id: "fv-202",
        frameId: "fr-2",
        colour: "Steel Grey",
        size: "53-18-143",
        sku: "OAK-OX8046-GRY-53",
        barcode: "700285889130",
        purchasePrice: 3600,
        sellingPrice: 6800,
        stockQuantity: 6,
      },
    ],
    inventoryLogs: [
      {
        id: "flog-2",
        frameId: "fr-2",
        type: "Opening Stock",
        quantity: 16,
        previousStock: 0,
        newStock: 16,
        warehouse: "Bengaluru Hub",
        notes: "Initial stock entry",
        createdAt: "2026-11-08 11:20",
      },
    ],
    createdOn: "2026-11-08",
    updatedOn: "2026-11-08",
  },
  {
    id: "fr-3",
    name: "Akila Apollo Aviator",
    sku: "AKL-APL-AVT",
    brand: "Akila",
    category: "Sunglass Frame",
    modelNumber: "APOLLO",
    description: "Minimal stainless steel aviator with slim temple tips.",
    status: true,
    frameType: "Full Rim",
    material: "Stainless Steel",
    shape: "Aviator",
    colour: "Gold",
    gender: "Unisex",
    size: "52-20-145",
    lensWidth: 52,
    bridgeWidth: 20,
    templeLength: 145,
    purchasePrice: 2800,
    sellingPrice: 5400,
    mrp: 6500,
    wholesalePrice: 4100,
    gstRate: 18,
    openingStock: 4,
    availableStock: 4,
    minimumStock: 6,
    supplier: "Apex Eyewear Trading",
    warehouseLocation: "Delhi Storefront",
    variants: [],
    inventoryLogs: [
      {
        id: "flog-3",
        frameId: "fr-3",
        type: "Opening Stock",
        quantity: 4,
        previousStock: 0,
        newStock: 4,
        warehouse: "Delhi Storefront",
        notes: "Opening stock below minimum threshold",
        createdAt: "2026-11-12 09:45",
      },
    ],
    createdOn: "2026-11-12",
    updatedOn: "2026-11-12",
  },
  {
    id: "fr-4",
    name: "Armani Exchange Half Rim",
    sku: "AX-3126-HR",
    brand: "Armani Exchange",
    category: "Optical Frame",
    modelNumber: "AX3126",
    description: "Sleek titanium half-rim frame suited for office wear.",
    status: true,
    frameType: "Half Rim",
    material: "Titanium",
    shape: "Rectangle",
    colour: "Gunmetal",
    gender: "Men",
    size: "54-17-140",
    lensWidth: 54,
    bridgeWidth: 17,
    templeLength: 140,
    purchasePrice: 4600,
    sellingPrice: 8500,
    mrp: 9900,
    wholesalePrice: 6400,
    gstRate: 12,
    openingStock: 12,
    availableStock: 12,
    minimumStock: 4,
    supplier: "VisionCare Optical Distributors",
    warehouseLocation: "Mumbai Main Warehouse",
    variants: [],
    inventoryLogs: [],
    createdOn: "2026-11-15",
    updatedOn: "2026-11-15",
  },
  {
    id: "fr-5",
    name: "Gucci Rimless Cat Eye",
    sku: "GUC-0061-CAT",
    brand: "Gucci",
    category: "Sunglass Frame",
    modelNumber: "GG0061S",
    description: "Refined rimless metal frame with subtle cat-eye silhouette.",
    status: false,
    frameType: "Rimless",
    material: "Metal",
    shape: "Cat Eye",
    colour: "Rose Gold",
    gender: "Women",
    size: "56-18-140",
    lensWidth: 56,
    bridgeWidth: 18,
    templeLength: 140,
    purchasePrice: 9500,
    sellingPrice: 17800,
    mrp: 21000,
    wholesalePrice: 13200,
    gstRate: 18,
    openingStock: 0,
    availableStock: 0,
    minimumStock: 3,
    supplier: "OptiPrime Global Imports",
    warehouseLocation: "Mumbai Main Warehouse",
    variants: [],
    inventoryLogs: [],
    createdOn: "2026-11-20",
    updatedOn: "2026-11-20",
  },
];

interface FrameStoreState {
  frames: FrameRecord[];
  addFrame: (
    data: Omit<
      FrameRecord,
      "id" | "availableStock" | "variants" | "inventoryLogs" | "createdOn" | "updatedOn"
    >
  ) => FrameRecord;
  updateFrame: (id: string, data: Partial<FrameRecord>) => void;
  deleteFrame: (id: string) => void;
  toggleFrameStatus: (id: string) => void;

  // Frame Variant Management
  addVariant: (frameId: string, variant: Omit<FrameVariant, "id" | "frameId">) => void;
  updateVariant: (
    frameId: string,
    variantId: string,
    data: Partial<FrameVariant>
  ) => void;
  deleteVariant: (frameId: string, variantId: string) => void;
}

export const useFrameStore = create<FrameStoreState>((set) => ({
  frames: INITIAL_FRAMES,

  addFrame: (data) => {
    const today = new Date().toISOString().split("T")[0];
    const id = `fr-${Date.now()}`;
    const openQty = Math.max(0, Number(data.openingStock) || 0);
    const openingLog: FrameInventoryLog[] =
      openQty > 0
        ? [
            {
              id: `flog-${Date.now()}`,
              frameId: id,
              type: "Opening Stock",
              quantity: openQty,
              previousStock: 0,
              newStock: openQty,
              warehouse: data.warehouseLocation || "Main Warehouse",
              notes: "Inventory record auto-initialized on frame creation",
              createdAt: nowStr(),
            },
          ]
        : [];

    const newFrame: FrameRecord = {
      ...data,
      id,
      openingStock: openQty,
      availableStock: openQty,
      variants: [],
      inventoryLogs: openingLog,
      createdOn: today,
      updatedOn: today,
    };

    set((state) => ({ frames: [newFrame, ...state.frames] }));
    return newFrame;
  },

  updateFrame: (id, data) => {
    const today = new Date().toISOString().split("T")[0];
    set((state) => ({
      frames: state.frames.map((f) =>
        f.id === id ? { ...f, ...data, updatedOn: today } : f
      ),
    }));
  },

  deleteFrame: (id) => {
    set((state) => ({ frames: state.frames.filter((f) => f.id !== id) }));
  },

  toggleFrameStatus: (id) => {
    set((state) => ({
      frames: state.frames.map((f) =>
        f.id === id
          ? {
              ...f,
              status: !f.status,
              updatedOn: new Date().toISOString().split("T")[0],
            }
          : f
      ),
    }));
  },

  addVariant: (frameId, variantData) => {
    const variant: FrameVariant = {
      ...variantData,
      id: `fv-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      frameId,
    };
    set((state) => ({
      frames: state.frames.map((frame) => {
        if (frame.id !== frameId) return frame;
        const variants = [...frame.variants, variant];
        const totalStock = variants.reduce(
          (sum, v) => sum + Number(v.stockQuantity || 0),
          0
        );
        const log: FrameInventoryLog | null =
          variant.stockQuantity > 0
            ? {
                id: `flog-${Date.now()}`,
                frameId,
                variantSku: variant.sku,
                type: "Stock Inward",
                quantity: variant.stockQuantity,
                previousStock: 0,
                newStock: variant.stockQuantity,
                warehouse: frame.warehouseLocation || "Main Warehouse",
                notes: `Added variant ${variant.colour} (${variant.size})`,
                createdAt: nowStr(),
              }
            : null;
        return {
          ...frame,
          variants,
          availableStock: totalStock,
          inventoryLogs: log ? [log, ...frame.inventoryLogs] : frame.inventoryLogs,
          updatedOn: new Date().toISOString().split("T")[0],
        };
      }),
    }));
  },

  updateVariant: (frameId, variantId, data) => {
    set((state) => ({
      frames: state.frames.map((frame) => {
        if (frame.id !== frameId) return frame;
        const oldVar = frame.variants.find((v) => v.id === variantId);
        const variants = frame.variants.map((v) =>
          v.id === variantId ? { ...v, ...data } : v
        );
        const totalStock = variants.reduce(
          (sum, v) => sum + Number(v.stockQuantity || 0),
          0
        );
        const qtyDiff =
          oldVar && data.stockQuantity !== undefined
            ? Number(data.stockQuantity) - oldVar.stockQuantity
            : 0;
        const log: FrameInventoryLog | null =
          oldVar && qtyDiff !== 0
            ? {
                id: `flog-${Date.now()}`,
                frameId,
                variantSku: data.sku || oldVar.sku,
                type: "Adjustment",
                quantity: qtyDiff,
                previousStock: oldVar.stockQuantity,
                newStock: Number(data.stockQuantity),
                warehouse: frame.warehouseLocation || "Main Warehouse",
                notes: "Variant stock updated",
                createdAt: nowStr(),
              }
            : null;

        return {
          ...frame,
          variants,
          availableStock: totalStock,
          inventoryLogs: log ? [log, ...frame.inventoryLogs] : frame.inventoryLogs,
          updatedOn: new Date().toISOString().split("T")[0],
        };
      }),
    }));
  },

  deleteVariant: (frameId, variantId) => {
    set((state) => ({
      frames: state.frames.map((frame) => {
        if (frame.id !== frameId) return frame;
        const variants = frame.variants.filter((v) => v.id !== variantId);
        const totalStock = variants.reduce(
          (sum, v) => sum + Number(v.stockQuantity || 0),
          0
        );
        return {
          ...frame,
          variants,
          availableStock: variants.length > 0 ? totalStock : frame.openingStock,
          updatedOn: new Date().toISOString().split("T")[0],
        };
      }),
    }));
  },
}));
