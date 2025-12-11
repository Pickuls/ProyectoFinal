const express = require("express");
const app = express();
app.use(express.json());
app.get("/health", (req, res) => res.json({ status: "ok", timestamp: Date.now() }));
app.post("/validate", (req, res) => {
  const { amount, card } = req.body;
  if (!amount || !card) return res.status(400).json({ error: "Missing data" });
  res.json({ valid: true, risk: "low" });
});
app.listen(3000, () => console.log("Transaction Validator running on 3000"));
