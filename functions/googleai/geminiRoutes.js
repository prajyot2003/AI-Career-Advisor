const express = require("express");
const router = express.Router();
const {google} = require("googleapis");

router.post("/chat", async (req, res) => {
  try {
    const {text} = req.body;
    // Call Google Gemini API (this is pseudo code)
    // Initialize client and send prompt
    // Replace with official Google API call syntax

    const client = new google.generativeai.GenerativeLanguage_();
    const response = await client.textGenerate({
      model: "gemini-1",
      prompt: text
    });

    res.json({reply: response.data.text});
  } catch (err) {
    console.error(err);
    res.status(500).json({error: err.message});
  }
});

module.exports = router;
