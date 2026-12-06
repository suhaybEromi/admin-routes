import express from "express";

import vendorPaymentController from "../../controllers/admin/vendorPayment.controller.js";

import asyncHandler from "../../middlewares/asyncHandler.js";
import authorizeRoles from "../../middlewares/authorizeRoles.js";
import { adminAuthMiddleware } from "../../middlewares/auth.js";
import verifyOrigin from "../../middlewares/verifyOrigin.js";

const router = express.Router();

// ============================================
// VENDOR: OWN PAYMENT SUMMARY
// ============================================
router.get(
  "/my-summary",
  adminAuthMiddleware,
  authorizeRoles("vendor"),
  asyncHandler(vendorPaymentController.getMyPaymentSummary),
);

// ============================================
// ADMIN: ALL VENDOR PAYMENT SUMMARIES
// ============================================
router.get(
  "/",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "viewer"),
  asyncHandler(vendorPaymentController.getVendorPaymentSummaries),
);

// ============================================
// ADMIN: VENDOR REVERSAL HISTORY
// ============================================
router.get(
  "/:vendorId/reversals",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "viewer"),
  asyncHandler(vendorPaymentController.getVendorReversals),
);

// ============================================
// ADMIN: VENDOR RECOVERY HISTORY
// ============================================
router.get(
  "/:vendorId/recoveries",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "viewer"),
  asyncHandler(vendorPaymentController.getVendorRecoveries),
);

// ============================================
// ADMIN: SINGLE VENDOR PAYMENT SUMMARY
// ============================================
router.get(
  "/:vendorId",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "viewer"),
  asyncHandler(vendorPaymentController.getVendorPaymentSummary),
);

// ============================================
// ADMIN: RECORD VENDOR PAYMENT
// Automatic debt recovery before cash payment.
// ============================================
router.post(
  "/:vendorId/pay",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin"),
  asyncHandler(vendorPaymentController.payVendor),
);

// ============================================
// ADMIN: RECOVER DEBT FROM EARNINGS
// Without making a cash payment.
// ============================================
router.post(
  "/:vendorId/recover",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin"),
  asyncHandler(vendorPaymentController.recoverVendorDebt),
);

// ============================================
// ADMIN: RECORD MANUAL VENDOR REPAYMENT
// Money received directly from the vendor.
// ============================================
router.post(
  "/:vendorId/repayment",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin"),
  asyncHandler(vendorPaymentController.repayVendorDebt),
);

export default router;
