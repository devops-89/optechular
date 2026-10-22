"use client";
import { useModal } from "@/store/useModal";
import {
  Modal as MuiModal,
  Box,
  Backdrop,
  IconButton,
  Fade,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { COLORS } from "@/utils/enum";

const style = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  maxHeight: "92vh",
  width: { xs: "95%", sm: "92%", md: "920px", lg: "1020px" },
  maxWidth: "96vw",
  bgcolor: COLORS.white,
  boxShadow: "0 25px 50px -12px rgba(15, 23, 42, 0.25)",
  border: `1px solid ${COLORS.sidebar_border}`,
  p: { xs: 2.5, sm: 3, md: 3.5 },
  borderRadius: "16px",
  outline: "none",
  overflowY: "auto",
  "&::-webkit-scrollbar": {
    width: "6px",
  },
  "&::-webkit-scrollbar-track": {
    background: "transparent",
  },
  "&::-webkit-scrollbar-thumb": {
    background: COLORS.scrollbar_thumb,
    borderRadius: "10px",
  },
};

export default function Modal() {
  const { content, hideModal } = useModal();

  const handleClose = () => hideModal();

  return (
    <MuiModal
      open={!!content}
      onClose={handleClose}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 400,
          sx: {
            backgroundColor: "rgba(15, 23, 42, 0.45)",
            backdropFilter: "blur(6px)",
          },
        },
      }}
    >
      <Fade in={!!content}>
        <Box sx={style}>
          <IconButton
            onClick={handleClose}
            aria-label="Close modal"
            size="small"
            sx={{
              position: "absolute",
              top: 18,
              right: 18,
              width: 32,
              height: 32,
              borderRadius: "8px",
              color: COLORS.icon_clear,
              backgroundColor: COLORS.search_bg,
              border: `1px solid ${COLORS.sidebar_border}`,
              transition: "all 0.18s ease-in-out",
              "&:hover": {
                color: COLORS.text_primary,
                backgroundColor: COLORS.hover_bg,
                borderColor: COLORS.border_hover,
                transform: "scale(1.05)",
              },
            }}
          >
            <CloseRoundedIcon sx={{ fontSize: 18 }} />
          </IconButton>
          <Box>{content}</Box>
        </Box>
      </Fade>
    </MuiModal>
  );
}
