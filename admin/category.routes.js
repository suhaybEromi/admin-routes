import express from "express";

import categoryController from "../../controllers/admin/category.controller.js";

import asyncHandler from "../../middlewares/asyncHandler.js";
import validate from "../../middlewares/validate.js";
import {
  createCategorySchema,
  updateCategorySchema,
  deleteCategorySchema,
} from "../../validations/admin/category.validation.js";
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
  asyncHandler(categoryController.getCategory),
);

// Admin Routes
router.post(
  "/",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "class"),
  uploadFile.single("categoryImage"),
  validate(createCategorySchema),
  asyncHandler(categoryController.addCategory),
);
router.put(
  "/:id",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "class"),
  uploadFile.single("categoryImage"),
  validate(updateCategorySchema),
  asyncHandler(categoryController.updateCategory),
);
router.delete(
  "/:id",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "class"),
  validate(deleteCategorySchema),
  asyncHandler(categoryController.deleteCategory),
);

export default router;
