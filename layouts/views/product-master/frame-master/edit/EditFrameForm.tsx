"use client";

import React from "react";
import {
  Box,
  Typography,
  TextField,
  FormControl,
  Select,
  MenuItem,
  RadioGroup,
  Radio,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { KeyboardArrowDownRounded } from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import { EditFrameFormData } from "./types";

interface EditFrameFormProps {
  formData: EditFrameFormData;
  onChange: (updated: Partial<EditFrameFormData>) => void;
}

const BRANDS = ["ARNETTE", "Akila", "ARMANI EXCHANGE", "Ray-Ban", "Oakley", "Gucci", "Prada"];
const RIM_TYPES = ["Full Rim", "Semi-Rimless", "Rimless"];
const RIM_SHAPES = [
  "ROUND/OVAL/PANTHOS",
  "RECTANGULAR",
  "SQUARE",
  "AVIATOR",
  "CAT EYE",
  "GEOMETRIC",
];
const MATERIALS = ["ACETATE", "METAL", "TITANIUM", "PLASTIC", "TR90", "WOOD"];
const GENDERS = ["Male", "Female", "Unisex"];
const TAX_RATES = ["GST - 5%", "GST - 12%", "GST - 18%", "GST - 0%"];

const EditFrameForm = ({ formData, onChange }: EditFrameFormProps) => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.8, mb: 4 }}>
      {/* Row 1: Brand & Model No */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          gap: 2.5,
        }}
      >
        <Box>
          <Typography sx={{ fontSize: "0.825rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.8 }}>
            Brand <Box component="span" sx={{ color: COLORS.error }}>*</Box>
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              value={formData.brand}
              onChange={(e) => onChange({ brand: e.target.value })}
              IconComponent={KeyboardArrowDownRounded}
              sx={{
                borderRadius: "8px",
                backgroundColor: COLORS.white,
                fontSize: "0.875rem",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.search_border,
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.border_hover,
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.primary,
                },
              }}
            >
              {BRANDS.map((brand) => (
                <MenuItem key={brand} value={brand} sx={{ fontSize: "0.875rem" }}>
                  {brand}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Box>
          <Typography sx={{ fontSize: "0.825rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.8 }}>
            Model No <Box component="span" sx={{ color: COLORS.error }}>*</Box>
          </Typography>
          <TextField
            fullWidth
            size="small"
            value={formData.modelNo}
            onChange={(e) => onChange({ modelNo: e.target.value })}
            placeholder="Enter Model No"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                backgroundColor: COLORS.white,
                fontSize: "0.875rem",
                "& fieldset": {
                  borderColor: COLORS.search_border,
                },
                "&:hover fieldset": {
                  borderColor: COLORS.border_hover,
                },
                "&.Mui-focused fieldset": {
                  borderColor: COLORS.primary,
                },
              },
            }}
          />
        </Box>
      </Box>

      {/* Row 2: Rim Type & Rim Shape */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          gap: 2.5,
        }}
      >
        <Box>
          <Typography sx={{ fontSize: "0.825rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.8 }}>
            Rim Type <Box component="span" sx={{ color: COLORS.error }}>*</Box>
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              value={formData.rimType}
              onChange={(e) => onChange({ rimType: e.target.value })}
              IconComponent={KeyboardArrowDownRounded}
              sx={{
                borderRadius: "8px",
                backgroundColor: COLORS.white,
                fontSize: "0.875rem",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.search_border,
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.border_hover,
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.primary,
                },
              }}
            >
              {RIM_TYPES.map((type) => (
                <MenuItem key={type} value={type} sx={{ fontSize: "0.875rem" }}>
                  {type}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Box>
          <Typography sx={{ fontSize: "0.825rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.8 }}>
            Rim Shape
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              value={formData.rimShape}
              onChange={(e) => onChange({ rimShape: e.target.value })}
              IconComponent={KeyboardArrowDownRounded}
              sx={{
                borderRadius: "8px",
                backgroundColor: COLORS.white,
                fontSize: "0.875rem",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.search_border,
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.border_hover,
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.primary,
                },
              }}
            >
              {RIM_SHAPES.map((shape) => (
                <MenuItem key={shape} value={shape} sx={{ fontSize: "0.875rem" }}>
                  {shape}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>

      {/* Row 3: Temple Material & Front Material */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          gap: 2.5,
        }}
      >
        <Box>
          <Typography sx={{ fontSize: "0.825rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.8 }}>
            Temple Material
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              value={formData.templeMaterial}
              onChange={(e) => onChange({ templeMaterial: e.target.value })}
              IconComponent={KeyboardArrowDownRounded}
              sx={{
                borderRadius: "8px",
                backgroundColor: COLORS.white,
                fontSize: "0.875rem",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.search_border,
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.border_hover,
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.primary,
                },
              }}
            >
              {MATERIALS.map((mat) => (
                <MenuItem key={mat} value={mat} sx={{ fontSize: "0.875rem" }}>
                  {mat}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Box>
          <Typography sx={{ fontSize: "0.825rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.8 }}>
            Front Material
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              value={formData.frontMaterial}
              onChange={(e) => onChange({ frontMaterial: e.target.value })}
              IconComponent={KeyboardArrowDownRounded}
              sx={{
                borderRadius: "8px",
                backgroundColor: COLORS.white,
                fontSize: "0.875rem",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.search_border,
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.border_hover,
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.primary,
                },
              }}
            >
              {MATERIALS.map((mat) => (
                <MenuItem key={mat} value={mat} sx={{ fontSize: "0.875rem" }}>
                  {mat}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>

      {/* Row 4: Category Radio & Options */}
      <Box>
        <Typography sx={{ fontSize: "0.825rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
          Category <Box component="span" sx={{ color: COLORS.error }}>*</Box>
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 3 }}>
          {/* Category Radios */}
          <RadioGroup
            row
            value={formData.category}
            onChange={(e) =>
              onChange({ category: e.target.value as "Optical Frame" | "Sunglasses" })
            }
          >
            <FormControlLabel
              value="Optical Frame"
              control={<Radio size="small" sx={{ color: COLORS.primary, "&.Mui-checked": { color: COLORS.primary } }} />}
              label={<Typography sx={{ fontSize: "0.875rem", color: COLORS.text_primary }}>Optical Frame</Typography>}
            />
            <FormControlLabel
              value="Sunglasses"
              control={<Radio size="small" sx={{ color: COLORS.primary, "&.Mui-checked": { color: COLORS.primary } }} />}
              label={<Typography sx={{ fontSize: "0.875rem", color: COLORS.text_primary }}>Sunglasses</Typography>}
            />
          </RadioGroup>

          {/* Rx-able & Clip-on Checkboxes */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <FormControlLabel
              control={
                <Checkbox
                  size="small"
                  checked={formData.rxAble}
                  onChange={(e) => onChange({ rxAble: e.target.checked })}
                  sx={{ color: COLORS.primary, "&.Mui-checked": { color: COLORS.primary } }}
                />
              }
              label={<Typography sx={{ fontSize: "0.875rem", color: COLORS.text_primary }}>Rx-able</Typography>}
            />
            <FormControlLabel
              control={
                <Checkbox
                  size="small"
                  checked={formData.clipOn}
                  onChange={(e) => onChange({ clipOn: e.target.checked })}
                  sx={{ color: COLORS.primary, "&.Mui-checked": { color: COLORS.primary } }}
                />
              }
              label={<Typography sx={{ fontSize: "0.875rem", color: COLORS.text_primary }}>Clip-on</Typography>}
            />
          </Box>
        </Box>
      </Box>

      {/* Row 5: Gender, HSN Code, Tax %, Capture Serial No */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr 1fr 1fr" },
          gap: 2.5,
          alignItems: "flex-end",
        }}
      >
        {/* Gender */}
        <Box>
          <Typography sx={{ fontSize: "0.825rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.8 }}>
            Gender
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              value={formData.gender}
              onChange={(e) => onChange({ gender: e.target.value })}
              IconComponent={KeyboardArrowDownRounded}
              sx={{
                borderRadius: "8px",
                backgroundColor: COLORS.white,
                fontSize: "0.875rem",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.search_border,
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.border_hover,
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.primary,
                },
              }}
            >
              {GENDERS.map((g) => (
                <MenuItem key={g} value={g} sx={{ fontSize: "0.875rem" }}>
                  {g}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* HSN Code */}
        <Box>
          <Typography sx={{ fontSize: "0.825rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.8 }}>
            HSN Code <Box component="span" sx={{ color: COLORS.error }}>*</Box>
          </Typography>
          <TextField
            fullWidth
            size="small"
            value={formData.hsnCode}
            onChange={(e) => onChange({ hsnCode: e.target.value })}
            placeholder="e.g. 90031100"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                backgroundColor: COLORS.white,
                fontSize: "0.875rem",
                "& fieldset": {
                  borderColor: COLORS.search_border,
                },
                "&:hover fieldset": {
                  borderColor: COLORS.border_hover,
                },
                "&.Mui-focused fieldset": {
                  borderColor: COLORS.primary,
                },
              },
            }}
          />
        </Box>

        {/* Tax % */}
        <Box>
          <Typography sx={{ fontSize: "0.825rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.8 }}>
            Tax % <Box component="span" sx={{ color: COLORS.error }}>*</Box>
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              value={formData.tax}
              onChange={(e) => onChange({ tax: e.target.value })}
              IconComponent={KeyboardArrowDownRounded}
              sx={{
                borderRadius: "8px",
                backgroundColor: COLORS.white,
                fontSize: "0.875rem",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.search_border,
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.border_hover,
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: COLORS.primary,
                },
              }}
            >
              {TAX_RATES.map((t) => (
                <MenuItem key={t} value={t} sx={{ fontSize: "0.875rem" }}>
                  {t}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Capture Serial No */}
        <Box>
          <Typography sx={{ fontSize: "0.825rem", fontWeight: 600, color: COLORS.text_secondary, mb: 0.6 }}>
            Capture Serial No
          </Typography>
          <RadioGroup
            row
            value={formData.captureSerialNo}
            onChange={(e) =>
              onChange({ captureSerialNo: e.target.value as "Yes" | "No" })
            }
          >
            <FormControlLabel
              value="Yes"
              control={<Radio size="small" sx={{ color: COLORS.primary, "&.Mui-checked": { color: COLORS.primary } }} />}
              label={<Typography sx={{ fontSize: "0.85rem", color: COLORS.text_primary }}>Yes</Typography>}
            />
            <FormControlLabel
              value="No"
              control={<Radio size="small" sx={{ color: COLORS.primary, "&.Mui-checked": { color: COLORS.primary } }} />}
              label={<Typography sx={{ fontSize: "0.85rem", color: COLORS.text_primary }}>No</Typography>}
            />
          </RadioGroup>
        </Box>
      </Box>
    </Box>
  );
};

export default EditFrameForm;
