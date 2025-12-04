const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const User = require("../models/User");
const WellnessGoal = require("../models/WellnessGoal");
const Reminder = require("../models/Reminder");

/* -----------------------------------------------
   GET PATIENT PROFILE
------------------------------------------------ */
router.get("/:id", auth(), async (req, res) => {
    try {
        const patient = await User.findById(req.params.id)
            .select("name email age allergies role doctorId specialization")
            .lean();

        if (!patient)
            return res.status(404).json({ message: "Patient not found" });

        res.json({ patient });
    } catch (err) {
        console.error("Profile fetch error:", err);
        res.status(500).json({ message: "Server error" });
    }
});

/* -----------------------------------------------
   GET PATIENT GOALS / WELLNESS LOGS
------------------------------------------------ */
router.get("/:id/goals", auth(), async (req, res) => {
    try {
        const goals = await WellnessGoal.find({ patientId: req.params.id })
            .sort({ createdAt: 1 })
            .lean();

        res.json({ goals });
    } catch (err) {
        console.error("Goal fetch error:", err);
        res.status(500).json({ message: "Unable to fetch goals" });
    }
});

/* -----------------------------------------------
   ADD WELLNESS LOG
   Allowed: the patient OR their doctor
------------------------------------------------ */
router.post("/:id/goals", auth(["patient", "doctor"]), async (req, res) => {
    try {
        const patientId = req.params.id;

        // Authorization: doctor must be assigned to patient
        if (req.user.role === "doctor") {
            const patient = await User.findById(patientId).select("doctorId");
            if (!patient || patient.doctorId?.toString() !== req.user.id) {
                return res.status(403).json({
                    message: "Doctor not assigned to this patient",
                });
            }
        }

        const goal = new WellnessGoal({
            patientId,
            steps: req.body.steps || 0,
            sleepHours: req.body.sleepHours || 0,
            waterIntake: req.body.waterIntake || 0,
            activeMinutes: req.body.activeMinutes || 0,
            mood: req.body.mood || null,
        });

        await goal.save();
        res.status(201).json({ goal });
    } catch (err) {
        console.error("Goal add error:", err);
        res.status(500).json({ message: "Unable to add goal" });
    }
});

/* -----------------------------------------------
   GET REMINDERS
------------------------------------------------ */
router.get("/:id/reminders", auth(), async (req, res) => {
    try {
        const reminders = await Reminder.find({ patientId: req.params.id })
            .sort({ dueDate: 1 })
            .lean();

        res.json({ reminders });
    } catch (err) {
        console.error("Reminder fetch error:", err);
        res.status(500).json({ message: "Unable to fetch reminders" });
    }
});

/* -----------------------------------------------
   TOGGLE REMINDER
------------------------------------------------ */
router.post("/:id/reminders/:reminderId/toggle", auth(), async (req, res) => {
    try {
        const reminder = await Reminder.findById(req.params.reminderId);

        if (!reminder)
            return res.status(404).json({ message: "Reminder not found" });

        reminder.status =
            reminder.status === "completed" ? "upcoming" : "completed";

        await reminder.save();

        res.json({ reminder });
    } catch (err) {
        console.error("Reminder toggle error:", err);
        res.status(500).json({ message: "Could not toggle reminder" });
    }
});

module.exports = router;
