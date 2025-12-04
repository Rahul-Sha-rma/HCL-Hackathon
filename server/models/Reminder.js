const mongoose = require("mongoose");

const ReminderSchema = new mongoose.Schema(
    {
        patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        text: { type: String, required: true },
        dueDate: { type: Date, required: true },
        status: { type: String, enum: ["upcoming", "completed", "missed"], default: "upcoming" },
        type: { type: String, enum: ["medication", "appointment", "lifestyle"], default: "lifestyle" }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Reminder", ReminderSchema);
