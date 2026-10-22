export interface BrandGroupItem {
  id: number;
  sNo: number;
  brandGroup: string;
  createdOn: string;
  status: boolean;
}

export type BrandGroupModalMode = "add" | "edit" | "view" | null;
