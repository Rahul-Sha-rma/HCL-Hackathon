const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const User = require("../models/User");


// ------------------------------------------------------------
// 🔹 1. PATIENT LIST FOR LOGGED-IN DOCTOR
// ------------------------------------------------------------
router.get("/patients", auth(["doctor"]), async (req, res) => {
    try {
        const doctorId = req.user.id;

        const patients = await User.find({ doctorId })
            .select("name email age allergies role")
            .lean();

        res.json({ patients });
    } catch (err) {
        console.error("Fetch doctor patients error:", err);
        res.status(500).json({ message: "Server error fetching patients" });
    }
});


// ------------------------------------------------------------
// 🔹 2. PUBLIC DOCTOR LIST (for patient to choose doctor)
// ------------------------------------------------------------
router.get("/list", auth(), async (req, res) => {
    try {
        const doctors = await User.find({ role: "doctor" })
            .select("name email specialization")
            .lean();

        res.json({ doctors });
    } catch (err) {
        console.error("Doctor list error:", err);
        res.status(500).json({ message: "Failed to fetch doctors" });
    }
});

module.exports = router;
