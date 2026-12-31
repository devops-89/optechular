import React, { Suspense } from "react";
import EditLensClient from "@/layouts/views/product-master/contact-lens-master/EditLensClient";

export const metadata = {
  title: "Edit Lens | Optechular",
  description: "Edit lens specifications, power configuration, pricing, and inventory.",
};

export default function EditLensPage() {
  return (
    <Suspense fallback={null}>
      <EditLensClient />
    </Suspense>
  );
}
