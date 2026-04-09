const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import the model you just made in Step 2
const Patient = require('./models/Patient');

const app = express();

// Middleware
app.use(cors()); // Allows your HTML/React frontend to connect
app.use(express.json()); // Allows the server to read JSON data sent by the user

// --- DATABASE CONNECTION ---
// We will use a variable for the connection string soon
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/medicure';

mongoose.connect(MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected Successfully"))
    .catch(err => console.error("❌ MongoDB Connection Error:", err));

// --- API ROUTES ---

// Route 1: Save a new Health Checkup
app.post('/api/assessment', async (req, res) => {
    try {
        const { name, age, sex, mobile, symptoms, history } = req.body;
        
        // Logical check for risk level
        const isHighRisk = history && history.length > 0;

        const newRecord = new Patient({
            name,
            age,
            sex,
            mobile,
            symptoms,
            history,
            isHighRisk
        });

        const savedRecord = await newRecord.save();
        res.status(201).json({ message: "Checkup saved!", data: savedRecord });
    } catch (error) {
        res.status(500).json({ error: "Error saving to database", details: error.message });
    }
});

// Route 2: Get all records (For your Admin Dashboard)
app.get('/api/patients', async (req, res) => {
    try {
        const patients = await Patient.find().sort({ createdAt: -1 });
        res.json(patients);
    } catch (error) {
        res.status(500).json({ error: "Error fetching records" });
    }
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});



// Route for Admin Login
app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body;

    // In a real app, you'd check this against a 'User' model in MongoDB.
    // For now, we use your existing credentials securely on the server.
    if (username === "AZHAAN" && password === "7878") {
        res.status(200).json({ success: true, message: "Login successful" });
    } else {
        res.status(401).json({ success: false, message: "Invalid credentials" });
    }
});