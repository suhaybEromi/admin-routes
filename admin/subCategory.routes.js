import express from "express";

import subCategoryController from "../../controllers/admin/subCategory.controller.js";

import asyncHandler from "../../middlewares/asyncHandler.js";
import validate from "../../middlewares/validate.js";
import {
  createSubCategorySchema,
  updateSubCategorySchema,
  deleteSubCategorySchema,
} from "../../validations/admin/subcategory.validation.js";

import { uploadFile } from "../../middlewares/uploadFile.js";
import { adminAuthMiddleware } from "../../middlewares/auth.js";
import authorizeRoles from "../../middlewares/authorizeRoles.js";
import verifyOrigin from "../../middlewares/verifyOrigin.js";

const router = express.Router();

// Public Routes.
router.get(
  "/",
  adminAuthMiddleware,
  authorizeRoles(
    "super_admin",
    "admin",
    "vendor",
    "website_manager",
    "viewer",
    "class",
  ),
  asyncHandler(subCategoryController.getSubCategory),
);

// Admin Routes
router.post(
  "/",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "class"),
  uploadFile.single("subCategoryImage"),
  validate(createSubCategorySchema),
  asyncHandler(subCategoryController.addSubCategory),
);

router.put(
  "/:id",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "class"),
  uploadFile.single("subCategoryImage"),
  validate(updateSubCategorySchema),
  asyncHandler(subCategoryController.updateSubCategory),
);
router.delete(
  "/:id",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "class"),
  validate(deleteSubCategorySchema),
  asyncHandler(subCategoryController.deleteSubCategory),
);

export default router;
