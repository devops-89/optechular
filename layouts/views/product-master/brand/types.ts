export interface BrandItem {
  id: number;
  sNo: number;
  brandName: string;
  brandGroup: string;
  brandCategoryName: string;
  activeFor: string; // e.g. "F/S", "F", "S", "CL"
  createdOn: string;
  status: boolean;
}

export type BrandModalMode = "add" | "edit" | "view" | null;
