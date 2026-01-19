const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");
const path = require("path");

const AI_API_URL = process.env.AI_API_URL;

async function processClaimWithAI(policePath, estimatePath, imagePath) {
  console.log("AI_API_URL:", AI_API_URL);
  console.log("Police path:", policePath, "exists:", fs.existsSync(policePath));
  console.log("Estimate path:", estimatePath, "exists:", fs.existsSync(estimatePath));
  console.log("Image path:", imagePath, "exists:", fs.existsSync(imagePath));

  const form = new FormData();

  form.append("police_report", fs.createReadStream(policePath));
  form.append("estimate_report", fs.createReadStream(estimatePath));
  form.append("damage_image", fs.createReadStream(imagePath));

  console.log("Sending request to:", `${AI_API_URL}/process-claim`);

  try {
    const response = await axios.post(
      `${AI_API_URL}/process-claim`,
      form,
      {
        headers: form.getHeaders(),
        timeout: 600000
      }
    );

    console.log("Response status:", response.status);
    return response.data;
  } catch (error) {
    console.error("Axios error:", error.response ? error.response.status : "No response", error.response ? error.response.data : error.message);
    throw error;
  }
}

module.exports = { processClaimWithAI };
