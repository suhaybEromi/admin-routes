import express from "express";
const router = express.Router();

import bannerController from "../../controllers/admin/banner.controller.js";
import asyncHandler from "../../middlewares/asyncHandler.js";

import validate from "../../middlewares/validate.js";
import {
  createBannerSchema,
  updateBannerSchema,
  deleteBannerSchema,
} from "../../validations/admin/banner.validation.js";
import { uploadFile } from "../../middlewares/uploadFile.js";
import { adminAuthMiddleware } from "../../middlewares/auth.js";
import authorizeRoles from "../../middlewares/authorizeRoles.js";
import verifyOrigin from "../../middlewares/verifyOrigin.js";

router.get(
  "/",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "website_manager"),
  asyncHandler(bannerController.getBanner),
);

router.get(
  "/targets/:targetType",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "website_manager"),
  asyncHandler(bannerController.getBannerTargetItems),
);

router.post(
  "/",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "website_manager"),
  uploadFile.single("bannerImage"),
  validate(createBannerSchema),
  asyncHandler(bannerController.addBanner),
);

router.put(
  "/:id",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "website_manager"),
  uploadFile.single("bannerImage"),
  validate(updateBannerSchema),
  asyncHandler(bannerController.updateBanner),
);

router.delete(
  "/:id",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "website_manager"),
  validate(deleteBannerSchema),
  asyncHandler(bannerController.deleteBanner),
);

export default router;
