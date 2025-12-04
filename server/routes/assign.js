const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const User = require("../models/User");

// Assign patient to doctor
router.post("/", auth(["doctor"]), async (req, res) => {
    try {
        const { patientId } = req.body;
        const doctorId = req.user.id;

        const doctor = await User.findById(doctorId);
        const patient = await User.findById(patientId);

        if (!doctor || !patient)
            return res.status(404).json({ message: "User not found" });

        if (doctor.role !== "doctor")
            return res.status(403).json({ message: "Not a doctor" });

        // Assign
        patient.doctorId = doctorId;
        doctor.patientIds.push(patientId);

        await patient.save();
        await doctor.save();

        res.json({ message: "Patient assigned successfully", doctor, patient });
    } catch (err) {
        res.status(500).json({ message: "Failed to assign patient" });
    }
});

module.exports = router;
