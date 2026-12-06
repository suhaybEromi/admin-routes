import express from "express";

import productBulkController from "../../controllers/admin/productBulk.controller.js";

import asyncHandler from "../../middlewares/asyncHandler.js";

import { adminAuthMiddleware } from "../../middlewares/auth.js";

import authorizeRoles from "../../middlewares/authorizeRoles.js";

import { uploadExcel } from "../../middlewares/excelUpload.js";

import verifyOrigin from "../../middlewares/verifyOrigin.js";

const router = express.Router();

/* =========================
  ADMIN
========================= */
// Get brands for selected vendor
router.get(
  "/admin/brands",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "class"),
  asyncHandler(productBulkController.getAdminVendorBrands),
);

// Export products by vendor / brand
router.get(
  "/admin/export",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "class"),
  asyncHandler(productBulkController.exportAdminProducts),
);

router.post(
  "/admin/preview",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "class"),
  uploadExcel.single("file"),
  asyncHandler(productBulkController.previewAdminProducts),
);

router.post(
  "/admin/confirm",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "class"),
  asyncHandler(productBulkController.confirmAdminProducts),
);

/* =========================
  VENDOR
========================= */
router.get(
  "/vendor/brands",
  adminAuthMiddleware,
  authorizeRoles("vendor"),
  asyncHandler(productBulkController.getVendorBrands),
);

router.get(
  "/vendor/export",
  adminAuthMiddleware,
  authorizeRoles("vendor"),
  asyncHandler(productBulkController.exportVendorProducts),
);

router.post(
  "/vendor/preview",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("vendor"),
  uploadExcel.single("file"),
  asyncHandler(productBulkController.previewVendorProducts),
);

router.post(
  "/vendor/confirm",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("vendor"),
  asyncHandler(productBulkController.confirmVendorProducts),
);

export default router;
