const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

const SECRET = "your_secret_key_here";

let ranks = {};

// Get rank
app.get("/rank/:userid", (req, res) => {
    const userId = req.params.userid;
    const rank = ranks[userId] || 0;
    res.json({ rank: rank });
});

// Set rank (protected)
app.post("/rank/:userid", (req, res) => {
    if (req.headers.authorization !== SECRET) {
        return res.status(403).json({ error: "Unauthorized" });
    }

    const userId = req.params.userid;
    const newRank = req.body.rank;
    ranks[userId] = newRank;

    res.json({ success: true });
});

// Required for Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running"));