import express from "express";

import productController from "../../controllers/admin/product.controller.js";

import { uploadFile } from "../../middlewares/uploadFile.js";
import asyncHandler from "../../middlewares/asyncHandler.js";
import validate from "../../middlewares/validate.js";
import {
  createProductSchema,
  deleteProductSchema,
  deleteSingleVariantImageSchema,
  updateProductSchema,
  updateProductStatusSchema,
  updateSingleVariantImageSchema,
} from "../../validations/admin/product.validation.js";

import parseProductFormData from "../../middlewares/parseProductFormData.js";
import { adminAuthMiddleware } from "../../middlewares/auth.js";
import authorizeRoles from "../../middlewares/authorizeRoles.js";
import canAccessProduct from "../../middlewares/canAccessProduct.js";
import verifyOrigin from "../../middlewares/verifyOrigin.js";

const router = express.Router();

// Fetch Product
router.get(
  "/",
  adminAuthMiddleware,
  authorizeRoles(
    "super_admin",
    "admin",
    "vendor",
    "website_manager",
    "external_order_staff",
    "viewer",
    "class",
  ),
  asyncHandler(productController.getProduct),
);

router.get(
  "/export",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "vendor", "viewer", "class"),
  asyncHandler(productController.exportProducts),
);

router.get(
  "/best-seller",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "vendor", "viewer"),
  asyncHandler(productController.getBestSellingProducts),
);

// Create Product
router.post(
  "/",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("vendor"),
  uploadFile.any(),
  parseProductFormData,
  validate(createProductSchema),
  asyncHandler(productController.addProduct),
);

// Update product text or text + optional new images
router.put(
  "/:id",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "vendor"),
  asyncHandler(canAccessProduct),
  uploadFile.any(),
  parseProductFormData,
  validate(updateProductSchema),
  asyncHandler(productController.updateProduct),
);

// Update status product.
router.put(
  "/update-status/:id",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "viewer", "class"),
  validate(updateProductStatusSchema),
  asyncHandler(productController.updateStatus),
);

// Replace one image only inside one variant
router.put(
  "/:productId/variants/:variantId/images/:imageId",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "vendor"),
  uploadFile.single("productImage"),
  validate(updateSingleVariantImageSchema),
  asyncHandler(productController.updateSingleVariantImage),
);

// Delete one image only inside one variant
router.delete(
  "/:productId/variants/:variantId/images/:imageId",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("vendor"),
  validate(deleteSingleVariantImageSchema),
  asyncHandler(productController.deleteSingleVariantImage),
);

// Delete whole product
router.delete(
  "/:id",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "vendor"),
  validate(deleteProductSchema),
  asyncHandler(productController.deleteProduct),
);

export default router;
