import CreateVendorView from "@/layouts/views/vendor/create/Index";

export const metadata = {
  title: "Add Vendor | Optechular",
  description: "Create a new vendor with GST details, contact information, and billing configuration.",
};

export default function CreateVendorPage() {
  return <CreateVendorView />;
}
