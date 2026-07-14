const express = require("express");
const { submitLead } = require("../controllers/submitLeadController");

const router = express.Router();

/** OpenAPI-алиас Mini App: POST `/sendContacts` */
router.post("/sendContacts", submitLead);

module.exports = router;
