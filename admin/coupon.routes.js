import express from "express";

import couponController from "../../controllers/admin/coupon.controller.js";

import asyncHandler from "../../middlewares/asyncHandler.js";
import validate from "../../middlewares/validate.js";

import { adminAuthMiddleware } from "../../middlewares/auth.js";
import authorizeRoles from "../../middlewares/authorizeRoles.js";
import verifyOrigin from "../../middlewares/verifyOrigin.js";

import {
  createCouponSchema,
  updateCouponSchema,
} from "../../validations/admin/coupon.validation.js";

const router = express.Router();

// GET ALL
router.get(
  "/",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "website_manager"),
  asyncHandler(couponController.getCoupons),
);

// CREATE
router.post(
  "/",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "website_manager"),
  validate(createCouponSchema),
  asyncHandler(couponController.createCoupon),
);

// UPDATE
router.put(
  "/:id",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "website_manager"),
  validate(updateCouponSchema),
  asyncHandler(couponController.updateCoupon),
);

// DELETE
router.delete(
  "/:id",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "website_manager"),
  asyncHandler(couponController.deleteCoupon),
);

export default router;
