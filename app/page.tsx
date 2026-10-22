import Login from "@/layouts/views/login/Index";
import { Box } from "@mui/material";
export default function Home() {
  return (
    <Box sx={{ width: "100%", overflowX: "hidden" }}>
      <Login />
    </Box>
  );
}
