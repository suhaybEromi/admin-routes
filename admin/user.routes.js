import express from "express";
const router = express.Router();

import userController from "../../controllers/admin/user.controller.js";

import asyncHandler from "../../middlewares/asyncHandler.js";
import { adminAuthMiddleware } from "../../middlewares/auth.js";
import authorizeRoles from "../../middlewares/authorizeRoles.js";
import validate from "../../middlewares/validate.js";
import {
  checkUserSchema,
  logoutSchema,
  refreshTokenSchema,
} from "../../validations/admin/user.validation.js";

import {
  adminLoginLimiter,
  adminRefreshTokenLimiter,
} from "../../middlewares/rateLimit.js";
import verifyOrigin from "../../middlewares/verifyOrigin.js";
import { uploadFile } from "../../middlewares/uploadFile.js";

// GET all vendor users
router.get(
  "/vendor",
  adminAuthMiddleware,
  authorizeRoles(
    "super_admin",
    "admin",
    "external_order_staff",
    "viewer",
    "class",
    "account",
  ),
  asyncHandler(userController.getVendorUsers),
);

// GET vendor user by ID
router.get(
  "/vendor/:userId",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "viewer", "class", "account"),
  asyncHandler(userController.getVendorUserById),
);

// UPDATE vendor profile
router.put(
  "/vendor/:userId/profile",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "account"),
  uploadFile.single("vendorImage"),
  asyncHandler(userController.updateProfile),
);

router.post(
  "/login",
  verifyOrigin,
  adminLoginLimiter,
  asyncHandler(userController.login),
);

router.post(
  "/refresh-token",
  verifyOrigin,
  adminRefreshTokenLimiter,
  validate(refreshTokenSchema),
  asyncHandler(userController.refreshToken),
);

router.post(
  "/logout",
  verifyOrigin,
  validate(logoutSchema),
  asyncHandler(userController.logout),
);

router.get(
  "/check-user",
  adminAuthMiddleware,
  validate(checkUserSchema),
  asyncHandler(userController.checkUser),
);

// and for register i use limiter, verifyOrigin.
// User management
router.post(
  "/create-user",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "account"),
  asyncHandler(userController.createUser),
);

export default router;
