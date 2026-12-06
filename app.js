// admin routes.
import adminUserRoutes from "./routes/admin/user.routes.js";
import adminDashboardRoutes from "./routes/admin/dashboard.routes.js";
import adminBrandRoutes from "./routes/admin/brand.routes.js";
import adminCategoryRoutes from "./routes/admin/category.routes.js";
import adminSubCategoryRoutes from "./routes/admin/subCategory.routes.js";
import adminCollectionRoutes from "./routes/admin/collection.routes.js";
import adminProductRoutes from "./routes/admin/product.routes.js";
import adminNotificationRoutes from "./routes/admin/notification.routes.js";
import adminVendorCommissionRoutes from "./routes/admin/vendorCommission.routes.js";
import vendorPaymentRoutes from "./routes/admin/vendorPayment.route.js";
import adminOrderRoutes from "./routes/admin/order.routes.js";
import adminReportRoutes from "./routes/admin/report.routes.js";
import vendorProductImportRoutes from "./routes/admin/vendorProductImport.routes.js";

const prefix = `/${process.env.PREFIX_ROUTES}`;
const adminPrefix = `${process.env.ADMIN_PREFIX_ROUTES}`;

// configure admin routes.
app.use(`${prefix}/${adminPrefix}/user`, adminUserRoutes);
app.use(`${prefix}/${adminPrefix}/dashboard`, adminDashboardRoutes);
app.use(`${prefix}/${adminPrefix}/brand`, adminBrandRoutes);
app.use(`${prefix}/${adminPrefix}/category`, adminCategoryRoutes);
app.use(`${prefix}/${adminPrefix}/subcategory`, adminSubCategoryRoutes);
app.use(`${prefix}/${adminPrefix}/collection`, adminCollectionRoutes);
app.use(`${prefix}/${adminPrefix}/product`, adminProductRoutes);
app.use(`${prefix}/${adminPrefix}/notification`, adminNotificationRoutes);
app.use(`${prefix}/${adminPrefix}/deal`, adminDealRoutes);
app.use(`${prefix}/${adminPrefix}/commission`, adminVendorCommissionRoutes);
app.use(`${prefix}/${adminPrefix}/vendor-payments`, vendorPaymentRoutes);
app.use(`${prefix}/${adminPrefix}/order`, adminOrderRoutes);
app.use(`${prefix}/${adminPrefix}/reports`, adminReportRoutes);
app.use(`${prefix}/${adminPrefix}/bulk`, adminProductBulkRoutes);

app.use(
  `${prefix}/${adminPrefix}/vendor-integrations`,
  vendorIntegrationRoutes,
);
app.use(
  `${prefix}/${adminPrefix}/vendor-product-imports`,
  vendorProductImportRoutes,
);
