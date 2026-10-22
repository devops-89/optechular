export interface FrameMasterItem {
  id: number;
  sNo: number;
  brandName: string;
  modelNo: string;
  category: string;
  rimType: string;
  createdOn: string;
  status: boolean;
}

export type ModalMode = "add" | "edit" | "view" | null;
