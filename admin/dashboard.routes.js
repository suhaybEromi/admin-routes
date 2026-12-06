import express from "express";
const router = express.Router();

import dashboardController from "../../controllers/admin/dashboard.controller.js";
import asyncHandler from "../../middlewares/asyncHandler.js";

import { adminAuthMiddleware } from "../../middlewares/auth.js";
import authorizeRoles from "../../middlewares/authorizeRoles.js";
import verifyOrigin from "../../middlewares/verifyOrigin.js";

router.get(
  "/",
  adminAuthMiddleware,
  authorizeRoles("super_admin", "admin", "vendor", "viewer"),
  asyncHandler(dashboardController.getDashboard),
);

export default router;
