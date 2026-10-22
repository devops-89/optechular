export type BillingMethodType = "Invoice" | "DC";

export interface VendorItem {
  id: number;
  sNo: number;
  vendorName: string;
  phoneNo: string;
  emailId: string;
  billingMethod: BillingMethodType;
  address?: string;
  gstNumber?: string;
  contactPerson?: string;
  status: boolean;
}

export type VendorModalMode = "add" | "edit" | "view";
