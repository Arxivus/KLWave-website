const express = require("express");
const { requireAuth } = require("../middleware/authMiddleware");
const {
  listApplications,
  getApplication,
  createApplication,
} = require("../controllers/applicationController");

const router = express.Router();

router.get("/", requireAuth, listApplications);
router.get("/:id", requireAuth, getApplication);
router.post("/", requireAuth, createApplication);

module.exports = router;
