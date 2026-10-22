"use client";

import React, { useState } from "react";
import login_bg from "@/images/banner/login_bg.jpg";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  Box,
  Card,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  CircularProgress,
} from "@mui/material";
import {
  EmailOutlined,
  LockOutlined,
  Visibility,
  VisibilityOff,
  ArrowForwardRounded,
  ShieldOutlined,
} from "@mui/icons-material";

const loginValidationSchema = Yup.object().shape({
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Email address is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  rememberMe: Yup.boolean().default(false),
});

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    validationSchema: loginValidationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      // Simulate authentication request
      console.log("Submitting login credentials:", values);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitting(false);
    },
  });

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        maxWidth: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        backgroundColor: "#070c18",
        backgroundImage: `radial-gradient(circle at 50% 50%, rgba(15, 23, 42, 0.4) 0%, rgba(7, 12, 24, 0.85) 100%), url(${login_bg.src})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        px: 2,
        py: 4,
        boxSizing: "border-box",
      }}
    >
      {/* Dynamic ambient glowing light orbs behind the glass card for optical refraction */}
      <Box
        sx={{
          position: "absolute",
          top: "22%",
          left: "calc(50% - 240px)",
          width: 280,
          height: 280,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.45) 0%, rgba(56, 189, 248, 0) 70%)",
          filter: "blur(50px)",
          pointerEvents: "none",
          zIndex: 0,
          animation: "floatSlow 8s ease-in-out infinite alternate",
          "@keyframes floatSlow": {
            "0%": { transform: "translateY(0px) scale(1)" },
            "100%": { transform: "translateY(-30px) scale(1.15)" },
          },
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "20%",
          right: "calc(50% - 220px)",
          width: 320,
          height: 320,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(129, 140, 248, 0.4) 0%, rgba(147, 51, 234, 0) 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
          zIndex: 0,
          animation: "floatDelay 10s ease-in-out infinite alternate",
          "@keyframes floatDelay": {
            "0%": { transform: "translateY(0px) scale(1)" },
            "100%": { transform: "translateY(25px) scale(1.1)" },
          },
        }}
      />

      {/* Glassmorphism Login Card */}
      <Card
        elevation={0}
        component="form"
        onSubmit={formik.handleSubmit}
        noValidate
        sx={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: 440,
          p: { xs: 3.5, sm: 4.5 },
          borderRadius: "24px",
          background:
            "linear-gradient(135deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.04) 100%)",
          backdropFilter: "blur(24px) saturate(180%)",
          WebkitBackdropFilter: "blur(24px) saturate(180%)",
          border: "1px solid rgba(255, 255, 255, 0.18)",
          borderTop: "1px solid rgba(255, 255, 255, 0.35)",
          borderLeft: "1px solid rgba(255, 255, 255, 0.28)",
          boxShadow: `
            0 30px 60px -12px rgba(0, 0, 0, 0.55),
            0 18px 36px -18px rgba(0, 0, 0, 0.4),
            inset 0 1px 1px 0 rgba(255, 255, 255, 0.35),
            inset 0 -1px 1px 0 rgba(0, 0, 0, 0.2)
          `,
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          "&:hover": {
            borderTop: "1px solid rgba(255, 255, 255, 0.45)",
            boxShadow: `
              0 35px 70px -10px rgba(0, 0, 0, 0.65),
              0 20px 40px -15px rgba(0, 0, 0, 0.45),
              inset 0 1px 1px 0 rgba(255, 255, 255, 0.45),
              inset 0 -1px 1px 0 rgba(0, 0, 0, 0.2)
            `,
          },
        }}
      >
        {/* Brand / Logo Icon */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            mb: 3.5,
          }}
        >
          <Box
            sx={{
              width: 52,
              height: 52,
              borderRadius: "16px",
              background:
                "linear-gradient(135deg, #38bdf8 0%, #6366f1 50%, #a855f7 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 24px -4px rgba(99, 102, 241, 0.55)",
              mb: 2,
              border: "1px solid rgba(255, 255, 255, 0.3)",
            }}
          >
            <ShieldOutlined sx={{ color: "#ffffff", fontSize: 28 }} />
          </Box>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#ffffff",
              fontSize: { xs: "1.5rem", sm: "1.75rem" },
            }}
          >
            Welcome Back
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "rgba(255, 255, 255, 0.72)",
              mt: 0.5,
              fontSize: "0.875rem",
            }}
          >
            Sign in to access your Optechular workspace
          </Typography>
        </Box>

        {/* Form Inputs */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2.2 }}>
          {/* Email Input */}
          <Box>
            <Typography
              component="label"
              htmlFor="email"
              sx={{
                display: "block",
                color: "rgba(255, 255, 255, 0.85)",
                fontSize: "0.8125rem",
                fontWeight: 500,
                mb: 0.75,
                letterSpacing: "0.01em",
              }}
            >
              Email Address
            </Typography>
            <TextField
              fullWidth
              id="email"
              name="email"
              type="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
              placeholder="name@example.com"
              variant="outlined"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlined
                        sx={{
                          color:
                            formik.touched.email && formik.errors.email
                              ? "#f87171"
                              : "rgba(255, 255, 255, 0.6)",
                          fontSize: 20,
                          mr: 0.5,
                        }}
                      />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  color: "#ffffff",
                  fontSize: "0.9375rem",
                  backgroundColor: "rgba(255, 255, 255, 0.06)",
                  backdropFilter: "blur(12px)",
                  borderRadius: "14px",
                  transition: "all 0.2s ease",
                  "& fieldset": {
                    borderColor: "rgba(255, 255, 255, 0.16)",
                  },
                  "&:hover fieldset": {
                    borderColor: "rgba(255, 255, 255, 0.3)",
                  },
                  "&.Mui-focused": {
                    backgroundColor: "rgba(255, 255, 255, 0.09)",
                    "& fieldset": {
                      borderColor: "#38bdf8",
                      borderWidth: "1.5px",
                    },
                    boxShadow: "0 0 0 4px rgba(56, 189, 248, 0.2)",
                  },
                  "&.Mui-error": {
                    "& fieldset": {
                      borderColor: "#f87171 !important",
                    },
                    boxShadow: "0 0 0 3px rgba(248, 113, 113, 0.25)",
                  },
                },
                "& .MuiInputBase-input::placeholder": {
                  color: "rgba(255, 255, 255, 0.4)",
                  opacity: 1,
                },
                "& .MuiFormHelperText-root": {
                  color: "#f87171",
                  fontSize: "0.75rem",
                  mt: 0.75,
                  ml: 0.5,
                },
              }}
            />
          </Box>

          {/* Password Input */}
          <Box>
            <Typography
              component="label"
              htmlFor="password"
              sx={{
                display: "block",
                color: "rgba(255, 255, 255, 0.85)",
                fontSize: "0.8125rem",
                fontWeight: 500,
                mb: 0.75,
                letterSpacing: "0.01em",
              }}
            >
              Password
            </Typography>
            <TextField
              fullWidth
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
              placeholder="••••••••••••"
              variant="outlined"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlined
                        sx={{
                          color:
                            formik.touched.password && formik.errors.password
                              ? "#f87171"
                              : "rgba(255, 255, 255, 0.6)",
                          fontSize: 20,
                          mr: 0.5,
                        }}
                      />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        sx={{
                          color: "rgba(255, 255, 255, 0.6)",
                          p: 0.75,
                          "&:hover": {
                            color: "#ffffff",
                            backgroundColor: "rgba(255, 255, 255, 0.1)",
                          },
                        }}
                      >
                        {showPassword ? (
                          <VisibilityOff sx={{ fontSize: 20 }} />
                        ) : (
                          <Visibility sx={{ fontSize: 20 }} />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  color: "#ffffff",
                  fontSize: "0.9375rem",
                  backgroundColor: "rgba(255, 255, 255, 0.06)",
                  backdropFilter: "blur(12px)",
                  borderRadius: "14px",
                  transition: "all 0.2s ease",
                  "& fieldset": {
                    borderColor: "rgba(255, 255, 255, 0.16)",
                  },
                  "&:hover fieldset": {
                    borderColor: "rgba(255, 255, 255, 0.3)",
                  },
                  "&.Mui-focused": {
                    backgroundColor: "rgba(255, 255, 255, 0.09)",
                    "& fieldset": {
                      borderColor: "#38bdf8",
                      borderWidth: "1.5px",
                    },
                    boxShadow: "0 0 0 4px rgba(56, 189, 248, 0.2)",
                  },
                  "&.Mui-error": {
                    "& fieldset": {
                      borderColor: "#f87171 !important",
                    },
                    boxShadow: "0 0 0 3px rgba(248, 113, 113, 0.25)",
                  },
                },
                "& .MuiInputBase-input::placeholder": {
                  color: "rgba(255, 255, 255, 0.4)",
                  opacity: 1,
                },
                "& .MuiFormHelperText-root": {
                  color: "#f87171",
                  fontSize: "0.75rem",
                  mt: 0.75,
                  ml: 0.5,
                },
              }}
            />
          </Box>

          {/* Remember Me & Forgot Password Row */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mt: -0.5,
            }}
          >
            <FormControlLabel
              control={
                <Checkbox
                  id="rememberMe"
                  name="rememberMe"
                  checked={formik.values.rememberMe}
                  onChange={formik.handleChange}
                  size="small"
                  sx={{
                    color: "rgba(255, 255, 255, 0.5)",
                    p: 0.5,
                    "&.Mui-checked": {
                      color: "#38bdf8",
                    },
                  }}
                />
              }
              label={
                <Typography
                  sx={{
                    color: "rgba(255, 255, 255, 0.75)",
                    fontSize: "0.8125rem",
                    userSelect: "none",
                  }}
                >
                  Remember me
                </Typography>
              }
              sx={{ ml: 0 }}
            />
            <Typography
              component="button"
              type="button"
              onClick={() => {}}
              sx={{
                background: "none",
                border: "none",
                padding: 0,
                color: "#67e8f9",
                fontSize: "0.8125rem",
                fontWeight: 500,
                cursor: "pointer",
                textDecoration: "none",
                transition: "all 0.2s ease",
                "&:hover": {
                  color: "#a5f3fc",
                  textDecoration: "underline",
                },
              }}
            >
              Forgot password?
            </Typography>
          </Box>

          {/* Sign In CTA Button */}
          <Button
            type="submit"
            fullWidth
            disabled={formik.isSubmitting}
            endIcon={
              !formik.isSubmitting && (
                <ArrowForwardRounded
                  sx={{
                    fontSize: "1.1rem !important",
                    transition: "transform 0.2s ease",
                  }}
                />
              )
            }
            sx={{
              mt: 1,
              py: 1.5,
              borderRadius: "14px",
              background:
                "linear-gradient(135deg, #0284c7 0%, #2563eb 50%, #4f46e5 100%)",
              color: "#ffffff",
              fontSize: "0.9375rem",
              fontWeight: 600,
              textTransform: "none",
              letterSpacing: "0.01em",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              boxShadow: "0 10px 25px -4px rgba(37, 99, 235, 0.5)",
              transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
              "&:hover": {
                background:
                  "linear-gradient(135deg, #0369a1 0%, #1d4ed8 50%, #4338ca 100%)",
                boxShadow: "0 14px 30px -4px rgba(37, 99, 235, 0.65)",
                transform: "translateY(-1.5px)",
                "& .MuiButton-endIcon": {
                  transform: "translateX(3px)",
                },
              },
              "&:active": {
                transform: "translateY(0px)",
                boxShadow: "0 6px 16px -2px rgba(37, 99, 235, 0.5)",
              },
              "&.Mui-disabled": {
                background: "rgba(255, 255, 255, 0.15)",
                color: "rgba(255, 255, 255, 0.4)",
              },
            }}
          >
            {formik.isSubmitting ? (
              <CircularProgress size={22} sx={{ color: "#ffffff" }} />
            ) : (
              "Sign In"
            )}
          </Button>
        </Box>

        {/* Security Badge */}
        <Box
          sx={{
            mt: 2.5,
            pt: 2,
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 0.75,
          }}
        >
          <ShieldOutlined
            sx={{ fontSize: 14, color: "rgba(255, 255, 255, 0.45)" }}
          />
          <Typography
            sx={{
              fontSize: "0.72rem",
              color: "rgba(255, 255, 255, 0.45)",
              letterSpacing: "0.02em",
            }}
          >
            256-bit SSL encrypted • Enterprise secure
          </Typography>
        </Box>
      </Card>
    </Box>
  );
};

export default Login;
