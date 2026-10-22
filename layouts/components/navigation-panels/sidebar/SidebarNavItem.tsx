"use client";

import React from "react";
import Link from "next/link";
import {
  Box,
  Typography,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Chip,
} from "@mui/material";
import { KeyboardArrowDownRounded } from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import { SidebarLinkItem, SubModule } from "./types";
import { getMenuIcon } from "./sidebarIcons";
import SidebarSubmenuItem from "./SidebarSubmenuItem";

interface SidebarNavItemProps {
  item: SidebarLinkItem;
  isOpen: boolean;
  onToggle: () => void;
  pathname: string;
}

const SidebarNavItem = ({ item, isOpen, onToggle, pathname }: SidebarNavItemProps) => {
  const hasSubmodules = Boolean(item.subModules && item.subModules.length > 0);
  const validSubmodules =
    item.subModules?.filter(
      (sub) => sub.label && sub.label.trim().length > 0
    ) || [];

  const isDirectActive = Boolean(
    item.url &&
      (pathname === item.url ||
        (item.url !== "/dashboard" && pathname.startsWith(item.url + "/")))
  );

  const hasActiveChild = Boolean(
    item.subModules?.some(
      (sub) => sub.url && (pathname === sub.url || pathname.startsWith(sub.url + "/"))
    )
  );

  const menuIcon = getMenuIcon(item.label);

  // Dropdown Item with Submodules
  if (hasSubmodules) {
    return (
      <Box>
        {/* Parent Toggle Button */}
        <ListItemButton
          onClick={onToggle}
          sx={{
            py: 0.8,
            px: 1.2,
            borderRadius: "8px",
            color: hasActiveChild ? COLORS.active_text : COLORS.text_secondary,
            backgroundColor: hasActiveChild
              ? COLORS.active_bg
              : isOpen
              ? COLORS.open_bg
              : COLORS.transparent,
            border: hasActiveChild
              ? `1px solid ${COLORS.active_border}`
              : `1px solid ${COLORS.transparent}`,
            transition: "all 0.15s ease",
            "&:hover": {
              backgroundColor: hasActiveChild
                ? COLORS.active_bg_hover
                : COLORS.hover_bg,
              color: COLORS.text_primary,
              "& .MuiListItemIcon-root": {
                color: COLORS.active_icon,
              },
            },
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: 32,
              color: hasActiveChild ? COLORS.active_icon : COLORS.icon_muted,
              transition: "color 0.15s ease",
            }}
          >
            {menuIcon}
          </ListItemIcon>
          <ListItemText
            primary={
              <Typography
                sx={{
                  fontSize: "0.835rem",
                  fontWeight: hasActiveChild ? 600 : 500,
                  letterSpacing: "0.01em",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {item.label}
              </Typography>
            }
          />
          <KeyboardArrowDownRounded
            sx={{
              fontSize: 18,
              color: hasActiveChild ? COLORS.active_text : COLORS.icon_arrow,
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.2s ease",
            }}
          />
        </ListItemButton>

        {/* Collapsible Submodules Area */}
        <Collapse in={isOpen} timeout="auto" unmountOnExit>
          <Box
            sx={{
              pl: 1.8,
              pr: 0.5,
              py: 0.3,
              my: 0.2,
              display: "flex",
              flexDirection: "column",
              gap: 0.2,
              borderLeft: `1.5px solid ${COLORS.sub_tree_border}`,
              ml: 2.2,
            }}
          >
            {validSubmodules.length > 0 ? (
              validSubmodules.map((sub: SubModule, subIdx: number) => {
                const isSubActive = Boolean(
                  sub.url &&
                    (pathname === sub.url || pathname.startsWith(sub.url + "/"))
                );

                return (
                  <SidebarSubmenuItem
                    key={`sub-${sub.label}-${subIdx}`}
                    sub={sub}
                    isActive={isSubActive}
                  />
                );
              })
            ) : (
              <Box
                sx={{
                  py: 0.5,
                  px: 1.2,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.74rem",
                    color: COLORS.text_placeholder,
                    fontStyle: "italic",
                  }}
                >
                  Coming soon
                </Typography>
                <Chip
                  label="Draft"
                  size="small"
                  sx={{
                    height: 18,
                    fontSize: "0.62rem",
                    backgroundColor: COLORS.draft_chip_bg,
                    color: COLORS.draft_chip_text,
                    border: `1px solid ${COLORS.draft_chip_border}`,
                  }}
                />
              </Box>
            )}
          </Box>
        </Collapse>
      </Box>
    );
  }

  // Direct Navigation Item
  return (
    <ListItemButton
      component={Link}
      href={item.url || "#"}
      sx={{
        py: 0.8,
        px: 1.2,
        borderRadius: "8px",
        color: isDirectActive ? COLORS.active_text : COLORS.text_secondary,
        backgroundColor: isDirectActive ? COLORS.active_bg : COLORS.transparent,
        border: isDirectActive
          ? `1px solid ${COLORS.active_border}`
          : `1px solid ${COLORS.transparent}`,
        transition: "all 0.15s ease",
        "&:hover": {
          backgroundColor: isDirectActive
            ? COLORS.active_bg_hover
            : COLORS.hover_bg,
          color: COLORS.text_primary,
          "& .MuiListItemIcon-root": {
            color: COLORS.active_icon,
          },
        },
      }}
    >
      <ListItemIcon
        sx={{
          minWidth: 32,
          color: isDirectActive ? COLORS.active_icon : COLORS.icon_muted,
          transition: "color 0.15s ease",
        }}
      >
        {menuIcon}
      </ListItemIcon>
      <ListItemText
        primary={
          <Typography
            sx={{
              fontSize: "0.835rem",
              fontWeight: isDirectActive ? 600 : 500,
              letterSpacing: "0.01em",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {item.label}
          </Typography>
        }
      />
      {isDirectActive && (
        <Box
          sx={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: COLORS.primary,
          }}
        />
      )}
    </ListItemButton>
  );
};

export default SidebarNavItem;
