const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    // Common fields for everyone
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["patient", "doctor"], required: true },

    // Patient-specific fields
    age: { type: Number },
    allergies: { type: [String], default: [] },

    // One doctor assigned to the patient
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    // Doctor-specific fields
    specialization: { type: String },

    // A doctor can have multiple patients
    patientIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
