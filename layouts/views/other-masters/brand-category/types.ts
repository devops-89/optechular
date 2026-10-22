export interface BrandCategoryItem {
  id: number;
  sNo: number;
  brandCategory: string;
  createdOn: string;
  status: boolean;
}

export type BrandCategoryModalMode = "add" | "edit" | "view" | null;
