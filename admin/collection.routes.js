import express from "express";

import collectionController from "../../controllers/admin/collection.controller.js";

import asyncHandler from "../../middlewares/asyncHandler.js";
import validate from "../../middlewares/validate.js";
import {
  createCollectionSchema,
  updateCollectionSchema,
  deleteCollectionSchema,
} from "../../validations/admin/collection.validation.js";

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
  asyncHandler(collectionController.getCollection),
);

// Admin Routes
router.post(
  "/",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "class"),
  uploadFile.single("collectionImage"),
  validate(createCollectionSchema),
  asyncHandler(collectionController.addCollection),
);
router.put(
  "/:id",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "class"),
  uploadFile.single("collectionImage"),
  validate(updateCollectionSchema),
  asyncHandler(collectionController.updateCollection),
);
router.delete(
  "/:id",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "class"),
  validate(deleteCollectionSchema),
  asyncHandler(collectionController.deleteCollection),
);

export default router;
