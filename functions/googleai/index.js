const functions = require("firebase-functions");
const express = require("express");
const cors = require("cors");

const vertexRoutes = require("./googleai/vertexRoutes");
const geminiRoutes = require("./googleai/geminiRoutes");
const bigQueryRoutes = require("./googleai/bigQueryRoutes");
const jobMarketRoutes = require("./googleai/jobMarketRoutes");

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

// Mount AI-related routes
app.use("/vertex", vertexRoutes);
app.use("/gemini", geminiRoutes);
app.use("/bigquery", bigQueryRoutes);
app.use("/jobmarket", jobMarketRoutes);

exports.api = functions.https.onRequest(app);
