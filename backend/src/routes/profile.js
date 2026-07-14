const express = require("express");
const { requireAuth } = require("../middleware/authMiddleware");
const { getProfile, patchProfile } = require("../controllers/profileController");

const router = express.Router();

router.get("/", requireAuth, getProfile);
router.patch("/", requireAuth, patchProfile);

module.exports = router;
