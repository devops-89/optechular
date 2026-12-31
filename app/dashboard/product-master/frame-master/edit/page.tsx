import React, { Suspense } from "react";
import EditFrameClient from "@/layouts/views/product-master/frame-master/EditFrameClient";

export const metadata = {
  title: "Edit Frame | Optechular",
  description: "Edit frame details, specifications, pricing, and inventory.",
};

export default function EditFramePage() {
  return (
    <Suspense fallback={null}>
      <EditFrameClient />
    </Suspense>
  );
}
