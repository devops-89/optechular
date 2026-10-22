"use client";

import React from "react";
import { Box, InputBase, IconButton } from "@mui/material";
import { SearchRounded, ClearRounded } from "@mui/icons-material";
import { COLORS } from "@/utils/enum";

interface SidebarSearchProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
}

const SidebarSearch = ({ value, onChange, onClear }: SidebarSearchProps) => {
  return (
    <Box sx={{ px: 2, pt: 1.6, pb: 1 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          backgroundColor: COLORS.search_bg,
          borderRadius: "8px",
          border: `1px solid ${COLORS.search_border}`,
          px: 1.2,
          py: 0.5,
          transition: "all 0.2s ease",
          "&:focus-within": {
            backgroundColor: COLORS.search_bg_focus,
            borderColor: COLORS.search_border_focus,
            boxShadow: `0 0 0 3px ${COLORS.search_focus_glow}`,
          },
        }}
      >
        <SearchRounded sx={{ fontSize: 18, color: COLORS.search_icon, mr: 0.8 }} />
        <InputBase
          fullWidth
          placeholder="Search menu..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          sx={{
            color: COLORS.text_primary,
            fontSize: "0.8125rem",
            "& input": {
              padding: 0,
              "&::placeholder": {
                color: COLORS.text_placeholder,
                opacity: 1,
              },
            },
          }}
        />
        {value && (
          <IconButton
            size="small"
            onClick={onClear}
            sx={{ p: 0.2, color: COLORS.icon_clear, "&:hover": { color: COLORS.text_primary } }}
          >
            <ClearRounded sx={{ fontSize: 15 }} />
          </IconButton>
        )}
      </Box>
    </Box>
  );
};

export default SidebarSearch;
