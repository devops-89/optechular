"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import FrameDetailsView from "./FrameDetailsView";

const ViewFrameClient = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") || "";
  return <FrameDetailsView frameId={id} />;
};

export default ViewFrameClient;
