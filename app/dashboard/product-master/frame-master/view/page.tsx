import React, { Suspense } from "react";
import ViewFrameClient from "@/layouts/views/product-master/frame-master/ViewFrameClient";

export const metadata = {
  title: "Frame Details & Variants | Optechular",
  description: "View frame specifications, pricing, inventory logs, and manage variants.",
};

export default function ViewFramePage() {
  return (
    <Suspense fallback={null}>
      <ViewFrameClient />
    </Suspense>
  );
}
