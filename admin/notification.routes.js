import express from "express";

import notificationController from "../../controllers/admin/notification.controller.js";
import asyncHandler from "../../middlewares/asyncHandler.js";
import { adminAuthMiddleware } from "../../middlewares/auth.js";
import authorizeRoles from "../../middlewares/authorizeRoles.js";
import verifyOrigin from "../../middlewares/verifyOrigin.js";

import notificationDeviceController from "../../controllers/admin/notificationDevice.controller.js";

const router = express.Router();

// ============================================
// REGISTER ADMIN MOBILE DEVICE
// ============================================
router.post(
  "/devices",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "vendor"),
  asyncHandler(notificationDeviceController.registerDevice),
);

// ============================================
// UPDATE ADMIN DEVICE LANGUAGE
// ============================================
router.patch(
  "/devices/:installationId/language",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "vendor"),
  asyncHandler(notificationDeviceController.updateDeviceLanguage),
);

// ============================================
// UNREGISTER ADMIN MOBILE DEVICE
// ============================================
router.delete(
  "/devices/:installationId",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "vendor"),
  asyncHandler(notificationDeviceController.unregisterDevice),
);

router.get(
  "/",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "vendor", "website_manager", "viewer"),
  asyncHandler(notificationController.getNotifications),
);

router.patch(
  "/read-all",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "vendor", "website_manager"),
  asyncHandler(notificationController.readAllNotifications),
);

router.patch(
  "/:id/read",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "vendor", "website_manager"),
  asyncHandler(notificationController.readNotification),
);

router.post(
  "/send",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "website_manager"),
  asyncHandler(notificationController.createNotification),
);

router.get(
  "/sent",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "website_manager"),
  asyncHandler(notificationController.getSentNotifications),
);

router.delete(
  "/sent/:batchId",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "website_manager"),
  asyncHandler(notificationController.deleteSentNotification),
);

router.delete(
  "/:id",
  adminAuthMiddleware,
  verifyOrigin,
  authorizeRoles("super_admin", "admin", "vendor", "website_manager"),
  asyncHandler(notificationController.deleteNotification),
);

export default router;
