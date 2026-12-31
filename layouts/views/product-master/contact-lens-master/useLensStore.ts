import { create } from "zustand";
import {
  InventoryTransaction,
  Lens,
  LensVariant,
  ProductBrand,
  StockMovementType,
  Supplier,
} from "./types";
import { INITIAL_BRANDS, INITIAL_LENSES, INITIAL_SUPPLIERS } from "./initialData";

interface StockMovementInput {
  lensId: string;
  variantId?: string;
  type: StockMovementType;
  quantity: number;
  referenceNo: string;
  warehouse: string;
  notes: string;
  createdBy?: string;
}

interface LensStoreState {
  lenses: Lens[];
  brands: ProductBrand[];
  suppliers: Supplier[];
  addLens: (lens: Omit<Lens, "id" | "createdAt" | "updatedAt">) => Lens;
  updateLens: (id: string, data: Partial<Lens>) => void;
  deleteLens: (id: string) => void;
  toggleLensStatus: (id: string) => void;
  addBrand: (name: string) => ProductBrand;

  // Variant CRUD
  addVariant: (lensId: string, variant: Omit<LensVariant, "id" | "lensId">) => void;
  updateVariant: (lensId: string, variantId: string, data: Partial<LensVariant>) => void;
  deleteVariant: (lensId: string, variantId: string) => void;
  importVariants: (lensId: string, variants: Omit<LensVariant, "id" | "lensId">[]) => void;

  // Stock Management (always logs an immutable InventoryTransaction)
  recordStockMovement: (input: StockMovementInput) => void;
}

const OUTWARD_TYPES: StockMovementType[] = [
  "Stock Outward",
  "Sales Stock Deduction",
  "Purchase Return",
  "Damaged Stock",
  "Stock Transfer",
];

function nowFormatted(): string {
  const d = new Date();
  const date = d.toISOString().split("T")[0];
  const time = d.toTimeString().slice(0, 5);
  return `${date} ${time}`;
}

export const useLensStore = create<LensStoreState>((set, get) => ({
  lenses: INITIAL_LENSES,
  brands: INITIAL_BRANDS,
  suppliers: INITIAL_SUPPLIERS,

  addLens: (lensData) => {
    const today = new Date().toISOString().split("T")[0];
    const id = `lens-${Date.now()}`;
    const newLens: Lens = {
      ...lensData,
      id,
      createdAt: today,
      updatedAt: today,
      transactions:
        lensData.inventory.openingStock > 0
          ? [
              {
                id: `tx-${Date.now()}`,
                lensId: id,
                type: "Stock Inward",
                quantity: lensData.inventory.openingStock,
                previousStock: 0,
                newStock: lensData.inventory.openingStock,
                referenceNo: `OPEN-${Date.now().toString().slice(-4)}`,
                warehouse: lensData.inventory.warehouseLocation || "Main Warehouse",
                notes: "Opening stock created with new lens",
                createdBy: "Admin",
                createdAt: nowFormatted(),
              },
            ]
          : [],
    };
    set((state) => ({ lenses: [newLens, ...state.lenses] }));
    return newLens;
  },

  updateLens: (id, data) => {
    const today = new Date().toISOString().split("T")[0];
    set((state) => ({
      lenses: state.lenses.map((lens) =>
        lens.id === id ? { ...lens, ...data, updatedAt: today } : lens
      ),
    }));
  },

  deleteLens: (id) => {
    set((state) => ({
      lenses: state.lenses.filter((lens) => lens.id !== id),
    }));
  },

  toggleLensStatus: (id) => {
    set((state) => ({
      lenses: state.lenses.map((lens) =>
        lens.id === id
          ? {
              ...lens,
              status: lens.status === "Active" ? "Inactive" : "Active",
              updatedAt: new Date().toISOString().split("T")[0],
            }
          : lens
      ),
    }));
  },

  addBrand: (name) => {
    const trimmed = name.trim();
    const existing = get().brands.find(
      (b) => b.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (existing) return existing;
    const newBrand: ProductBrand = {
      id: `br-${Date.now()}`,
      name: trimmed,
    };
    set((state) => ({ brands: [...state.brands, newBrand] }));
    return newBrand;
  },

  addVariant: (lensId, variantData) => {
    const variant: LensVariant = {
      ...variantData,
      id: `var-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      lensId,
    };
    set((state) => ({
      lenses: state.lenses.map((lens) => {
        if (lens.id !== lensId) return lens;
        const variants = [...lens.variants, variant];
        const totalVariantStock = variants.reduce(
          (sum, v) => sum + Number(v.stockQuantity || 0),
          0
        );
        const tx: InventoryTransaction | null =
          variant.stockQuantity > 0
            ? {
                id: `tx-${Date.now()}`,
                lensId,
                variantId: variant.id,
                variantSku: variant.variantSku,
                type: "Stock Inward",
                quantity: variant.stockQuantity,
                previousStock: 0,
                newStock: variant.stockQuantity,
                referenceNo: `VAR-ADD`,
                warehouse: lens.inventory.warehouseLocation,
                notes: `Initial stock for variant ${variant.variantSku}`,
                createdBy: "Admin",
                createdAt: nowFormatted(),
              }
            : null;

        return {
          ...lens,
          variants,
          inventory: {
            ...lens.inventory,
            availableStock: lens.inventory.trackByVariant
              ? totalVariantStock
              : lens.inventory.availableStock,
          },
          transactions: tx ? [tx, ...lens.transactions] : lens.transactions,
          updatedAt: new Date().toISOString().split("T")[0],
        };
      }),
    }));
  },

  updateVariant: (lensId, variantId, data) => {
    set((state) => ({
      lenses: state.lenses.map((lens) => {
        if (lens.id !== lensId) return lens;
        const variants = lens.variants.map((v) =>
          v.id === variantId ? { ...v, ...data } : v
        );
        const totalVariantStock = variants.reduce(
          (sum, v) => sum + Number(v.stockQuantity || 0),
          0
        );
        return {
          ...lens,
          variants,
          inventory: {
            ...lens.inventory,
            availableStock: lens.inventory.trackByVariant
              ? totalVariantStock
              : lens.inventory.availableStock,
          },
          updatedAt: new Date().toISOString().split("T")[0],
        };
      }),
    }));
  },

  deleteVariant: (lensId, variantId) => {
    set((state) => ({
      lenses: state.lenses.map((lens) => {
        if (lens.id !== lensId) return lens;
        const variants = lens.variants.filter((v) => v.id !== variantId);
        const totalVariantStock = variants.reduce(
          (sum, v) => sum + Number(v.stockQuantity || 0),
          0
        );
        return {
          ...lens,
          variants,
          inventory: {
            ...lens.inventory,
            availableStock: lens.inventory.trackByVariant
              ? totalVariantStock
              : lens.inventory.availableStock,
          },
          updatedAt: new Date().toISOString().split("T")[0],
        };
      }),
    }));
  },

  importVariants: (lensId, incomingVariants) => {
    set((state) => ({
      lenses: state.lenses.map((lens) => {
        if (lens.id !== lensId) return lens;
        const existingSkus = new Set(
          lens.variants.map((v) => v.variantSku.toLowerCase())
        );
        const validNew: LensVariant[] = incomingVariants
          .filter((v) => v.variantSku && !existingSkus.has(v.variantSku.toLowerCase()))
          .map((v, idx) => ({
            ...v,
            id: `var-csv-${Date.now()}-${idx}`,
            lensId,
          }));
        const variants = [...lens.variants, ...validNew];
        const totalVariantStock = variants.reduce(
          (sum, v) => sum + Number(v.stockQuantity || 0),
          0
        );
        const importedStock = validNew.reduce(
          (sum, v) => sum + Number(v.stockQuantity || 0),
          0
        );
        const tx: InventoryTransaction = {
          id: `tx-csv-${Date.now()}`,
          lensId,
          type: "Stock Inward",
          quantity: importedStock,
          previousStock: lens.inventory.availableStock,
          newStock: lens.inventory.trackByVariant
            ? totalVariantStock
            : lens.inventory.availableStock + importedStock,
          referenceNo: `CSV-${Date.now().toString().slice(-4)}`,
          warehouse: lens.inventory.warehouseLocation,
          notes: `Imported ${validNew.length} variants via CSV`,
          createdBy: "Admin",
          createdAt: nowFormatted(),
        };
        return {
          ...lens,
          variants,
          inventory: {
            ...lens.inventory,
            availableStock: lens.inventory.trackByVariant
              ? totalVariantStock
              : lens.inventory.availableStock,
          },
          transactions: [tx, ...lens.transactions],
          updatedAt: new Date().toISOString().split("T")[0],
        };
      }),
    }));
  },

  recordStockMovement: ({
    lensId,
    variantId,
    type,
    quantity,
    referenceNo,
    warehouse,
    notes,
    createdBy = "Admin",
  }) => {
    const absQty = Math.abs(Number(quantity) || 0);
    if (absQty === 0) return;

    const delta =
      type === "Stock Adjustment"
        ? Number(quantity)
        : OUTWARD_TYPES.includes(type)
        ? -absQty
        : absQty;

    set((state) => ({
      lenses: state.lenses.map((lens) => {
        if (lens.id !== lensId) return lens;

        if (variantId) {
          const targetVar = lens.variants.find((v) => v.id === variantId);
          if (!targetVar) return lens;
          const prevVarStock = targetVar.stockQuantity;
          const newVarStock = Math.max(0, prevVarStock + delta);
          const updatedVariants = lens.variants.map((v) =>
            v.id === variantId ? { ...v, stockQuantity: newVarStock } : v
          );
          const newTotal = updatedVariants.reduce(
            (sum, v) => sum + Number(v.stockQuantity || 0),
            0
          );
          const tx: InventoryTransaction = {
            id: `tx-${Date.now()}`,
            lensId,
            variantId,
            variantSku: targetVar.variantSku,
            type,
            quantity: newVarStock - prevVarStock,
            previousStock: prevVarStock,
            newStock: newVarStock,
            referenceNo: referenceNo || `MOV-${Date.now().toString().slice(-4)}`,
            warehouse: warehouse || lens.inventory.warehouseLocation,
            notes,
            createdBy,
            createdAt: nowFormatted(),
          };
          return {
            ...lens,
            variants: updatedVariants,
            inventory: {
              ...lens.inventory,
              availableStock: lens.inventory.trackByVariant
                ? newTotal
                : Math.max(0, lens.inventory.availableStock + delta),
            },
            transactions: [tx, ...lens.transactions],
            updatedAt: new Date().toISOString().split("T")[0],
          };
        }

        const prevStock = lens.inventory.availableStock;
        const newStock = Math.max(0, prevStock + delta);
        const tx: InventoryTransaction = {
          id: `tx-${Date.now()}`,
          lensId,
          type,
          quantity: newStock - prevStock,
          previousStock: prevStock,
          newStock,
          referenceNo: referenceNo || `MOV-${Date.now().toString().slice(-4)}`,
          warehouse: warehouse || lens.inventory.warehouseLocation,
          notes,
          createdBy,
          createdAt: nowFormatted(),
        };
        return {
          ...lens,
          inventory: { ...lens.inventory, availableStock: newStock },
          transactions: [tx, ...lens.transactions],
          updatedAt: new Date().toISOString().split("T")[0],
        };
      }),
    }));
  },
}));
