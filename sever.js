
const express = require("express");
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

// Simulation state (resets when server restarts)
let balance = 1000;

const transactions = [];

app.get("/", (req, res) => {
  res.send("My backend is online!");
});

app.get("/api/health", (req, res) => {
  res.json({ status: "online" });
});

app.get("/api/config", (req, res) => {
  res.json({
    name: "My Backend",
    version: "1.1.0",
    maintenance: false,
    simulation: true
  });
});

// Get simulated balance
app.get("/api/sim/balance", (req, res) => {
  res.json({ balance });
});

// Get transaction history
app.get("/api/sim/transactions", (req, res) => {
  res.json({ transactions });
});

// Record a simulated transaction
app.post("/api/sim/transactions", (req, res) => {
  const { type, amount, description } = req.body;

  if (!Number.isFinite(amount) || amount <= 0) {
    return res.status(400).json({
      error: "Invalid amount"
    });
  }

  if (!["purchase", "send", "credit", "debit"].includes(type)) {
    return res.status(400).json({
      error: "Invalid transaction type"
    });
  }

  const change =
    type === "send" || type === "debit"
      ? -amount
      : amount;

  if (balance + change < 0) {
    return res.status(400).json({
      error: "Insufficient simulated balance"
    });
  }

  balance += change;

  const transaction = {
    id: Date.now().toString(),
    type,
    amount,
    description: description || type,
    balanceAfter: balance,
    timestamp: new Date().toISOString()
  };

  transactions.unshift(transaction);

  res.json({
    success: true,
    balance,
    transaction
  });
});

// Reset simulation
app.post("/api/sim/reset", (req, res) => {
  balance = 1000;
  transactions.length = 0;

  res.json({
    success: true,
    balance,
    transactions: []
  });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
      
