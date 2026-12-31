import CustomerListView from "@/layouts/views/customers/Index";

export const metadata = {
  title: "Customers | Optechular",
  description: "View and manage retail, VIP, corporate, and wholesale customers.",
};

export default function CustomersPage() {
  return <CustomerListView />;
}
