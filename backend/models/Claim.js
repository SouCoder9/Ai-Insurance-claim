const mongoose = require("mongoose");

const ClaimSchema = new mongoose.Schema({
  name: String,
  email: String,

  policeReport: String,
  estimateReport: String,
  damageImage: String,

  aiResult: Object,
  status: {
    type: String,
    default: "pending"
  }
}, { timestamps: true });

module.exports = mongoose.model("Claim", ClaimSchema);
