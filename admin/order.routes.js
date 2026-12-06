import express from "express";

import orderController from "../../controllers/admin/order.controller.js";
import asyncHandler from "../../middlewares/asyncHandler.js";
import authorizeRoles from "../../middlewares/authorizeRoles.js";
import { adminAuthMiddleware } from "../../middlewares/auth.js";
import verifyOrigin from "../../middlewares/verifyOrigin.js";

const router = express.Router();

// ============================================
// GET ORDERS
// ============================================
router.get(
  "/",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "vendor", "delivery", "viewer"),
  asyncHandler(orderController.getOrders),
);

router.get(
  "/vendors",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "delivery"),
  asyncHandler(orderController.getOrderVendors),
);

// ============================================
// CUSTOMER REFUNDS
// ============================================

// Get refund history for an order.
router.get(
  "/:orderId/refunds",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin"),
  asyncHandler(orderController.getOrderRefunds),
);

// Prepare financials and reserve manual transfer.
router.patch(
  "/refunds/:refundId/start",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin"),
  asyncHandler(orderController.startNassRefund),
);

// Verify and record completed manual transfer.
router.patch(
  "/refunds/:refundId/complete",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin"),
  asyncHandler(orderController.completeNassRefund),
);

router.patch(
  "/refunds/:refundId/manual-review",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin"),
  asyncHandler(orderController.reviewNassRefund),
);

router.patch(
  "/refunds/:refundId/resume",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin"),
  asyncHandler(orderController.resumeNassRefund),
);

// ============================================
// GET SINGLE ORDER
// ============================================
router.get(
  "/:orderId",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "vendor", "delivery", "viewer"),
  asyncHandler(orderController.getSingleOrder),
);

// ============================================
// VENDOR RESPONSE
// ============================================
router.put(
  "/:orderId/items/:itemId/vendor-response",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("vendor", "super_admin", "admin", "delivery"),
  asyncHandler(orderController.respondToOrderItem),
);

// ============================================
// CANCELLATION REQUEST
// ============================================
router.post(
  "/:orderId/items/:itemId/cancellation-request",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("vendor"),
  asyncHandler(orderController.requestOrderItemCancellation),
);

router.put(
  "/:orderId/items/:itemId/cancellation/approve",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin"),
  asyncHandler(orderController.approveOrderItemCancellation),
);

router.put(
  "/:orderId/items/:itemId/cancellation/reject",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin"),
  asyncHandler(orderController.rejectOrderItemCancellation),
);

// ============================================
// ORDER STATUS
// ============================================
router.put(
  "/:orderId/status",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "delivery"),
  asyncHandler(orderController.updateOrderStatus),
);

router.put(
  "/:orderId/items/:itemId/status",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "delivery"),
  asyncHandler(orderController.updateOrderItemStatus),
);

// ============================================
// MANUAL FULFILLMENT
// ============================================
router.put(
  "/:orderId/items/:itemId/manual-fulfill",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "delivery"),
  asyncHandler(orderController.manualFulfillOrderItem),
);

// ============================================
// COD PAYMENT
// ============================================
router.patch(
  "/:orderId/confirm-cod-payment",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "delivery"),
  asyncHandler(orderController.confirmCodPayment),
);

export default router;
