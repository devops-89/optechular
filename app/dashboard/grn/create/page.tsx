import NewGrnView from "@/layouts/views/grn/create/Index";

export const metadata = {
  title: "New GRN | Optechular",
  description: "Create a new Goods Received Note (GRN) with vendor, document, and barcode processing.",
};

export default function NewGrnPage() {
  return <NewGrnView />;
}
