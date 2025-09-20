const express = require("express");
const router = express.Router();
const {BigQuery} = require("@google-cloud/bigquery");

const bigqueryClient = new BigQuery();

router.get("/analytics", async (req, res) => {
  try {
    const query = `SELECT * FROM \`your-project.your_dataset.analytics_table\` LIMIT 50`;
    const [rows] = await bigqueryClient.query({query});
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({error: err.message});
  }
});

module.exports = router;
