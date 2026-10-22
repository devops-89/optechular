export interface VendorItem {
  id: string;
  name: string;
  mobile: string;
  address: string;
  gstNumber: string;
  email?: string;
  contactPerson?: string;
}

export interface GrnItem {
  id: string;
  barcode: string;
  sku: string;
  productName: string;
  category: string;
  quantity: number;
  rate: number;
  taxPercent: number;
  total: number;
}

export type ProductType =
  | "Optical Lens"
  | "Frame/Sunglass"
  | "Accessories"
  | "Contact Lens"
  | "Services"
  | "Frame/Sunglass_Rx"
  | "Accompaniments";

export type BillingMethod = "Invoice" | "DC";

export type AgainstPO = "Yes" | "No";

export type EntryMode = "Combined Entry" | "Separate Entry" | "Bulk Process";

export interface GrnFormData {
  vendorId: string;
  vendorName: string;
  mobileNumber: string;
  address: string;
  gstNumber: string;
  documentNo: string;
  documentDate: string;
  billingMethod: BillingMethod;
  againstPO: AgainstPO;
  poNumber?: string;
  productType: ProductType;
  entryMode: EntryMode;
  items: GrnItem[];
}
