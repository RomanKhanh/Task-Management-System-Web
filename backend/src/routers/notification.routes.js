import express from "express";

import {
  getNotifications,
  createNotificationController,
  markAsRead
} from "../controllers/notification.controller.js";

const router = express.Router();

router.get("/:userId", getNotifications);

router.post("/", createNotificationController);

router.put("/:id/read", markAsRead);

export default router;