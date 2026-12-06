import express from "express";

import brandController from "../../controllers/admin/brand.controller.js";

import asyncHandler from "../../middlewares/asyncHandler.js";
import validate from "../../middlewares/validate.js";
import {
  createBrandSchema,
  updateBrandSchema,
  deleteBrandSchema,
} from "../../validations/admin/brand.validation.js";
import { uploadFile } from "../../middlewares/uploadFile.js";
import { adminAuthMiddleware } from "../../middlewares/auth.js";
import authorizeRoles from "../../middlewares/authorizeRoles.js";
import verifyOrigin from "../../middlewares/verifyOrigin.js";

const router = express.Router();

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
  asyncHandler(brandController.getBrand),
);

router.post(
  "/",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "class"),
  uploadFile.single("brandImage"),
  validate(createBrandSchema),
  asyncHandler(brandController.addBrand),
);
router.put(
  "/:id",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "class"),
  uploadFile.single("brandImage"),
  validate(updateBrandSchema),
  asyncHandler(brandController.updateBrand),
);
router.delete(
  "/:id",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "class"),
  validate(deleteBrandSchema),
  asyncHandler(brandController.deleteBrand),
);

export default router;
