import express from "express";

import vendorProductImportController from "../../controllers/admin/vendorProductImport.controller.js";

import validate from "../../middlewares/validate.js";
import asyncHandler from "../../middlewares/asyncHandler.js";

import {
  vendorProductImportIdParamSchema,
  updateVendorProductImportSchema,
  approveVendorProductImportSchema,
  rejectVendorProductImportSchema,
} from "../../validations/admin/vendorProductImport.validation.js";

import { adminAuthMiddleware } from "../../middlewares/auth.js";
import authorizeRoles from "../../middlewares/authorizeRoles.js";
import verifyOrigin from "../../middlewares/verifyOrigin.js";

const router = express.Router();

// GET all imported vendor products
router.get(
  "/",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "class"),
  asyncHandler(vendorProductImportController.getVendorProductImports),
);

// GET one imported vendor product
router.get(
  "/:id",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "class"),
  validate(vendorProductImportIdParamSchema),
  asyncHandler(vendorProductImportController.getVendorProductImportById),
);

// UPDATE / MAP imported product before approval
router.patch(
  "/:id",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "class"),
  validate(updateVendorProductImportSchema),
  asyncHandler(vendorProductImportController.updateVendorProductImport),
);

// APPROVE imported product
router.post(
  "/:id/approve",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "class"),
  validate(approveVendorProductImportSchema),
  asyncHandler(vendorProductImportController.approveVendorProductImport),
);

// REJECT imported product
router.post(
  "/:id/reject",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "class"),
  validate(rejectVendorProductImportSchema),
  asyncHandler(vendorProductImportController.rejectVendorProductImport),
);

export default router;
