export type VendorType = "Indian" | "International";

export type GstinStatus = "Registered" | "Unregistered" | "Composite";

export type ReverseChargesApplicable = "Yes" | "No";

export type BillingMethodType = "Invoice" | "Delivery Challan (DC)";

export interface CreateVendorFormData {
  // Vendor Information
  vendorType: VendorType;

  // GST Details
  gstinStatus: GstinStatus;
  gstNumber: string;
  panNumber: string;
  isGstVerified?: boolean;

  // Vendor Details
  legalName: string;
  address1: string;
  address2: string;
  landmark: string;
  pinCode: string;
  city: string;
  state: string;
  country: string;

  // Contact Information
  email: string;
  whatsAppGroupId: string;
  mobileCode: string;
  mobileNumber: string;
  telephone: string;

  // Billing Details
  isReverseChargesApplicable: ReverseChargesApplicable;
  billingMethod: BillingMethodType;
  isServiceProvider: boolean;
}
