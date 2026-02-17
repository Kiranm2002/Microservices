import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { services } from "../config/services.js";

const router = express.Router();

/**
 * USER SERVICE ROUTES
 */
router.use(
  "/users",
  createProxyMiddleware({
    target: services.userService,
    changeOrigin: true,
    pathRewrite: {
      "^/users": "/api/users"
    }
  })
);

/**
 * MEDIA SERVICE ROUTES
 */
router.use(
  "/media",
  createProxyMiddleware({
    target: services.mediaService,
    changeOrigin: true,
    pathRewrite: {
      "^/media": "/api/media"
    }
  })
);

export default router;
