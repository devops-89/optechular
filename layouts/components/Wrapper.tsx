import { Box } from "@mui/material";
import React, { ReactNode } from "react";

const Wrapper = ({ children }: { children: ReactNode }) => {
  return (
    <Box
      sx={{
        marginLeft: { xs: 0, md: "276px" },
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
        p: { xs: 2, md: 3 },
        pt: { xs: 2, md: "44px" },
        boxSizing: "border-box",
      }}
    >
      {children}
    </Box>
  );
};

export default Wrapper;
