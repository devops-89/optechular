"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Wrapper from "@/layouts/components/Wrapper";
import { Button, Card, Typography } from "@mui/material";
import { COLORS } from "@/utils/enum";
import { useFrameStore } from "./useFrameStore";
import FrameWizardForm from "./FrameWizardForm";

const EditFrameClient = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id") || "";
  const { frames } = useFrameStore();
  const existing = frames.find((f) => f.id === id);

  if (!existing) {
    return (
      <Wrapper>
        <Card sx={{ maxWidth: 600, mx: "auto", p: 4, textAlign: "center", borderRadius: "14px" }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Frame Not Found</Typography>
          <Typography sx={{ fontSize: "0.875rem", color: COLORS.text_muted, mb: 3 }}>
            This frame record does not exist in the current session.
          </Typography>
          <Button
            variant="contained"
            onClick={() => router.push("/dashboard/product-master/frame-master")}
            sx={{ textTransform: "none", backgroundColor: COLORS.primary }}
          >
            Back to Frame Master
          </Button>
        </Card>
      </Wrapper>
    );
  }

  return <FrameWizardForm mode="edit" existingFrame={existing} />;
};

export default EditFrameClient;
