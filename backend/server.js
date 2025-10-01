
// 1. Import Dependencies
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// 2. Middleware
app.use(cors()); // Allows your frontend to talk to this backend
app.use(express.json()); // Allows server to accept JSON data in requests

// 3. Connect to MongoDB Atlas
// IMPORTANT: Replace this with your actual connection string from MongoDB Atlas
const mongoURI = 'mongodb+srv://gethired_user:gethired1234@gethiredcluster.0gyuvlo.mongodb.net/?retryWrites=true&w=majority&appName=GetHiredCluster'; 

mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("SUCCESS: MongoDB connected successfully."))
    .catch(err => console.error("ERROR: MongoDB connection error:", err));

// 4. Define the Data Schema (the structure of a 'Job')
const jobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String, required: true },
    description: { type: String, required: true },
    postedAt: { type: Date, default: Date.now }
});

const Job = mongoose.model('Job', jobSchema);

// 5. Define API Routes (Endpoints)
// GET Route: Fetch all jobs
app.get('/api/jobs', async (req, res) => {
    try {
        const jobs = await Job.find().sort({ postedAt: -1 }); // Get newest jobs first
        res.json(jobs);
    } catch (error) {
        res.status(500).json({ message: "Error fetching jobs", error });
    }
});

// POST Route: Create a new job
app.post('/api/jobs', async (req, res) => {
    try {
        const newJob = new Job({
            title: req.body.title,
            company: req.body.company,
            location: req.body.location,
            description: req.body.description
        });
        const savedJob = await newJob.save();
        res.status(201).json(savedJob); // 201 means 'Created'
    } catch (error) {
        res.status(400).json({ message: "Error posting job", error }); // 400 means 'Bad Request'
    }
});

// 6. Start the Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
