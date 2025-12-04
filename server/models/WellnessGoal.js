const mongoose = require("mongoose");

const WellnessGoalSchema = new mongoose.Schema(
    {
        patientId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        // Activity data
        steps: { type: Number, required: true },
        sleepHours: { type: Number, required: true },
        waterIntake: { type: Number, required: true },
        activeMinutes: { type: Number, required: true },

        // Optional mood field
        mood: { type: String, default: null }
    },
    { timestamps: true }
);

module.exports = mongoose.model("WellnessGoal", WellnessGoalSchema);
