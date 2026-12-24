const express = require("express");
const router = express.Router();
const { listRaffles, getRaffle } = require("./controllers-raffleController");

router.get("/", listRaffles);
router.get("/:id", getRaffle);

module.exports = router;
