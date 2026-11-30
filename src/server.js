const express = require("express");
const app = express();
const PORT = 5000;
// Health check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Student Hub API is running"
    });
});
// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

//guru