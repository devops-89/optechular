export type CustomerGroup = "Regular" | "VIP" | "Corporate" | "Wholesale";
export type CustomerGender = "Male" | "Female" | "Other";

export interface CustomerRecord {
  id: string;
  code: string;
  name: string;
  phone: string;
  email: string;
  group: CustomerGroup;
  gender: CustomerGender;
  city: string;
  address: string;
  totalOrders: number;
  totalSpent: number;
  lastVisit: string;
  status: boolean;
  notes: string;
}

export const CUSTOMER_GROUPS: CustomerGroup[] = [
  "Regular",
  "VIP",
  "Corporate",
  "Wholesale",
];

export const CUSTOMER_GENDERS: CustomerGender[] = ["Male", "Female", "Other"];

export function formatINR(amount: number): string {
  return `₹${Number(amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
