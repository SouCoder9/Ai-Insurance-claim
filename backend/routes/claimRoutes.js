const express = require("express");
const multer = require("multer");
const {
  uploadDocuments,
  processClaim,
  getClaimStatus,
  getAllClaims
} = require("../controllers/claimController");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post(
  "/upload",
  upload.fields([
    { name: "police_report", maxCount: 1 },
    { name: "estimate_report", maxCount: 1 },
    { name: "damage_image", maxCount: 1 }
  ]),
  uploadDocuments
);

router.post("/process/:id", processClaim);
router.get("/:id", getClaimStatus);
router.get("/all", getAllClaims);

module.exports = router;
