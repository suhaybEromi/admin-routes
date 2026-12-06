import express from "express";
const router = express.Router();

import reportController from "../../controllers/admin/report.controller.js";

import asyncHandler from "../../middlewares/asyncHandler.js";
import { adminAuthMiddleware } from "../../middlewares/auth.js";
import authorizeRoles from "../../middlewares/authorizeRoles.js";

// admin
router.get(
  "/admin/export",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "viewer"),
  asyncHandler(reportController.exportAdminReport),
);

// vendor
router.get(
  "/vendor/export",
  adminAuthMiddleware,
  authorizeRoles("vendor"),
  asyncHandler(reportController.exportVendorReport),
);

export default router;
