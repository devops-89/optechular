import LensFormView from "@/layouts/views/product-master/contact-lens-master/LensFormView";

export const metadata = {
  title: "Add New Lens | Optechular",
  description:
    "Create a new lens with technical specs, power configuration, coatings, pricing, and inventory.",
};

export default function AddLensPage() {
  return <LensFormView mode="add" />;
}
