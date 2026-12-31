"use client";

import React from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Wrapper from "@/layouts/components/Wrapper";
import { Button, Card, Typography } from "@mui/material";
import { COLORS } from "@/utils/enum";
import { useLensStore } from "./useLensStore";
import LensFormView from "./LensFormView";

const EditLensClient = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("id") || "";
  const { lenses } = useLensStore();
  const existingLens = lenses.find((l) => l.id === id);

  if (!existingLens) {
    return (
      <Wrapper>
        <Card
          elevation={0}
          sx={{
            maxWidth: 640,
            mx: "auto",
            p: 4,
            textAlign: "center",
            borderRadius: "14px",
            border: `1px solid ${COLORS.sidebar_border}`,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
            Lens Not Found
          </Typography>
          <Typography sx={{ fontSize: "0.875rem", color: COLORS.text_muted, mb: 3 }}>
            Unable to locate the lens to edit in this session.
          </Typography>
          <Button
            variant="contained"
            onClick={() =>
              router.push("/dashboard/product-master/contact-lens-master")
            }
            sx={{ textTransform: "none", backgroundColor: COLORS.primary }}
          >
            Back to Lens Management
          </Button>
        </Card>
      </Wrapper>
    );
  }

  return <LensFormView mode="edit" existingLens={existingLens} />;
};

export default EditLensClient;
