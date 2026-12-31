"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import LensDetailsView from "./LensDetailsView";

const ViewLensClient = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") || "";
  return <LensDetailsView lensId={id} />;
};

export default ViewLensClient;
