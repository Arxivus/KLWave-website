const express = require("express");
const { submitLead } = require("../controllers/submitLeadController");
const authRouter = require("./auth");
const profileRouter = require("./profile");
const applicationsRouter = require("./applications");
const feedbackRouter = require("./feedback");
const calculatedCostRouter = require("./calculatedCost");

const router = express.Router();

/** Совместимость с Telegram Mini App: POST /api/send */
router.post("/send", express.text({ type: "*/*", limit: "1mb" }), (req, res, next) => {
  if (typeof req.body === "string" && req.body.trim()) {
    try {
      req.body = JSON.parse(req.body);
    } catch {
      return res.status(400).json({ errors: ["Invalid JSON body"] });
    }
  }

  return submitLead(req, res, next);
});

/** Mini App: проверка доступности API */
router.get("/get", (_req, res) => {
  res.status(200).json({ ok: true, service: "KLWave API" });
});

router.use("/auth", authRouter);
router.use("/profile", profileRouter);
router.use("/applications", applicationsRouter);
router.use("/feedback", feedbackRouter);
router.use(calculatedCostRouter);

module.exports = router;
