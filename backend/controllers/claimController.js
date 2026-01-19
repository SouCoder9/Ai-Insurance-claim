const Claim = require("../models/Claim");
const { processClaimWithAI } = require("../services/aiService");

exports.uploadDocuments = async (req, res) => {
  try {
    const claim = await Claim.create({
      name: req.body.name,
      email: req.body.email,
      policeReport: req.files.police_report[0].path,
      estimateReport: req.files.estimate_report[0].path,
      damageImage: req.files.damage_image[0].path
    });
    res.json(claim);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllClaims = async (req, res) => {
  try {
    const claims = await Claim.find();
    res.json(claims);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.processClaim = async (req, res) => {
  try {
    const claim = await Claim.findById(req.params.id);
    if (!claim) return res.status(404).json({ error: "Claim not found" });
    const aiResult = await processClaimWithAI(
      claim.policeReport,
      claim.estimateReport,
      claim.damageImage
    );
    claim.aiResult = aiResult;
    claim.status = "completed";
    await claim.save();
    res.json(claim);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getClaimStatus = async (req, res) => {
  try {
    const claim = await Claim.findById(req.params.id);
    if (!claim) return res.status(404).json({ error: "Claim not found" });
    res.json(claim);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
