import { create } from "zustand";
import { CustomerRecord } from "./types";

const INITIAL_CUSTOMERS: CustomerRecord[] = [
  {
    id: "cust-1",
    code: "CUST-1001",
    name: "Ananya Sharma",
    phone: "+91 98201 33412",
    email: "ananya.sharma@example.com",
    group: "VIP",
    gender: "Female",
    city: "Mumbai",
    address: "402, Sea View Residency, Bandra West, Mumbai",
    totalOrders: 9,
    totalSpent: 48250,
    lastVisit: "2026-11-24",
    status: true,
    notes: "Prefers high-index blue cut lenses and titanium frames.",
  },
  {
    id: "cust-2",
    code: "CUST-1002",
    name: "Rohan Verma",
    phone: "+91 98110 77845",
    email: "rohan.verma@example.com",
    group: "Regular",
    gender: "Male",
    city: "New Delhi",
    address: "28, Green Park Extension, New Delhi",
    totalOrders: 4,
    totalSpent: 19400,
    lastVisit: "2026-11-22",
    status: true,
    notes: "Regular photochromic sunglass buyer.",
  },
  {
    id: "cust-3",
    code: "CUST-1003",
    name: "Suresh Iyer",
    phone: "+91 98452 66109",
    email: "suresh.iyer@example.com",
    group: "VIP",
    gender: "Male",
    city: "Bengaluru",
    address: "17, Indiranagar 100 Feet Rd, Bengaluru",
    totalOrders: 12,
    totalSpent: 74900,
    lastVisit: "2026-11-18",
    status: true,
    notes: "Progressive lens wearer — Zeiss ClearView preferred.",
  },
  {
    id: "cust-4",
    code: "CUST-1004",
    name: "Meera Patel",
    phone: "+91 98980 44210",
    email: "meera.patel@example.com",
    group: "Regular",
    gender: "Female",
    city: "Ahmedabad",
    address: "9, Satellite Road, Ahmedabad",
    totalOrders: 2,
    totalSpent: 8600,
    lastVisit: "2026-11-10",
    status: true,
    notes: "Interested in daily disposable contact lenses.",
  },
  {
    id: "cust-5",
    code: "CUST-1005",
    name: "Karan Malhotra",
    phone: "+91 98731 55201",
    email: "karan.m@corp-optics.in",
    group: "Corporate",
    gender: "Male",
    city: "Gurugram",
    address: "Cyber Hub Tower B, DLF Phase 2, Gurugram",
    totalOrders: 7,
    totalSpent: 92300,
    lastVisit: "2026-11-08",
    status: true,
    notes: "Corporate blue-cut eyewear bulk orders for employees.",
  },
  {
    id: "cust-6",
    code: "CUST-1006",
    name: "Divya Nair",
    phone: "+91 94440 88213",
    email: "divya.nair@example.com",
    group: "Regular",
    gender: "Female",
    city: "Chennai",
    address: "55, Adyar Main Road, Chennai",
    totalOrders: 1,
    totalSpent: 3450,
    lastVisit: "2026-10-15",
    status: false,
    notes: "",
  },
  {
    id: "cust-7",
    code: "CUST-1007",
    name: "Vikramaditya Rao",
    phone: "+91 98490 12987",
    email: "orders@raovision.in",
    group: "Wholesale",
    gender: "Male",
    city: "Hyderabad",
    address: "104, Banjara Hills Road 12, Hyderabad",
    totalOrders: 18,
    totalSpent: 215000,
    lastVisit: "2026-11-26",
    status: true,
    notes: "Monthly wholesale partner account.",
  },
];

interface CustomerStoreState {
  customers: CustomerRecord[];
  addCustomer: (
    data: Omit<CustomerRecord, "id" | "code" | "totalOrders" | "totalSpent" | "lastVisit">
  ) => void;
  updateCustomer: (id: string, data: Partial<CustomerRecord>) => void;
  deleteCustomer: (id: string) => void;
  toggleStatus: (id: string) => void;
}

export const useCustomerStore = create<CustomerStoreState>((set) => ({
  customers: INITIAL_CUSTOMERS,

  addCustomer: (data) => {
    const id = `cust-${Date.now()}`;
    const today = new Date().toISOString().split("T")[0];
    set((state) => {
      const code = `CUST-${1001 + state.customers.length}`;
      const newCustomer: CustomerRecord = {
        ...data,
        id,
        code,
        totalOrders: 0,
        totalSpent: 0,
        lastVisit: today,
      };
      return { customers: [newCustomer, ...state.customers] };
    });
  },

  updateCustomer: (id, data) => {
    set((state) => ({
      customers: state.customers.map((c) =>
        c.id === id ? { ...c, ...data } : c
      ),
    }));
  },

  deleteCustomer: (id) => {
    set((state) => ({
      customers: state.customers.filter((c) => c.id !== id),
    }));
  },

  toggleStatus: (id) => {
    set((state) => ({
      customers: state.customers.map((c) =>
        c.id === id ? { ...c, status: !c.status } : c
      ),
    }));
  },
}));
