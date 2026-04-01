import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// CONFIG
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// MIDDLEWARE
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// VIEW ENGINE
app.set('view engine', 'ejs');

// DATABASE CONNECTION (DISABLED FOR TESTING)
// mongoose.connect(process.env.MONGO_URI)
// .then(() => console.log("✅ MongoDB Connected"))
// .catch((err) => console.log("❌ DB Error:", err));

console.log("⚠️  MongoDB disabled for testing - data won't be saved");

// SCHEMA
const studentSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    course: String
});

// MODEL
const Student = mongoose.model("Student", studentSchema);

// ROUTES

// Home Page (Form Page)
app.get('/', (req, res) => {
    const success = req.query.success;
    res.render('index', { success }); // Pass success to template
});

// Handle Form Submission
app.post('/form', async (req, res) => {
    try {
        console.log("📨 Form data received:", req.body);
        const { name, email, phone, course } = req.body;

        // Validation
        if (!name || !email || !phone || !course) {
            return res.status(400).send("❌ All fields are required!");
        }

        // FOR TESTING ONLY - skip database save
        console.log("✅ Form submitted successfully (database disabled)!");

        res.redirect('/?success=true');
    } catch (error) {
        console.log("❌ Error:", error.message);
        res.status(500).send("❌ Error: " + error.message);
    }
});

// SERVER START
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});