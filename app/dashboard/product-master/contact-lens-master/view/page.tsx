import React, { Suspense } from "react";
import ViewLensClient from "@/layouts/views/product-master/contact-lens-master/ViewLensClient";

export const metadata = {
  title: "Lens Details | Optechular",
  description:
    "View complete lens specifications, variants, power configuration, stock movements, and history.",
};

export default function ViewLensPage() {
  return (
    <Suspense fallback={null}>
      <ViewLensClient />
    </Suspense>
  );
}
