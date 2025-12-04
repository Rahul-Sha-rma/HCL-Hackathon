import React, { useState } from "react";
import axios from "axios";
import { ShieldPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Register: React.FC = () => {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState<"patient" | "doctor">("patient");

    const [age, setAge] = useState("");
    const [specialization, setSpecialization] = useState("");
    const [allergies, setAllergies] = useState("");
    const [doctorId, setDoctorId] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const API = "http://localhost:4000/api/auth/register";

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const payload: any = {
                name,
                email,
                password,
                role,
            };

            if (role === "patient") {
                if (age) payload.age = Number(age);
                if (allergies)
                    payload.allergies = allergies.split(",").map((a) => a.trim());
                if (doctorId) payload.doctorId = doctorId;
            }

            if (role === "doctor" && specialization) {
                payload.specialization = specialization;
            }

            await axios.post(API, payload);
            navigate("/login");
        } catch (err: any) {
            setError(err.response?.data?.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center px-4">
            {/* Header / Icon */}
            <div className="mb-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-100 text-teal-600 mb-4">
                    <ShieldPlus className="w-8 h-8" />
                </div>
                <h1 className="text-3xl font-bold text-slate-800">Create Your Account</h1>
                <p className="text-slate-500 mt-2">
                    Join VitalSync and start your wellness journey
                </p>
            </div>

            {/* Form Card */}
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-slate-100 space-y-4"
            >
                {error && (
                    <div className="mb-2 p-3 bg-rose-50 text-rose-600 text-sm rounded-lg">
                        {error}
                    </div>
                )}

                {/* Name */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                        Full Name
                    </label>
                    <input
                        type="text"
                        required
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                    />
                </div>

                {/* Email */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                        Email Address
                    </label>
                    <input
                        type="email"
                        required
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                    />
                </div>

                {/* Password */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                        Password
                    </label>
                    <input
                        type="password"
                        required
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                    />
                </div>

                {/* Role */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                        Select Role
                    </label>
                    <select
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                        value={role}
                        onChange={(e) => setRole(e.target.value as any)}
                    >
                        <option value="patient">Patient</option>
                        <option value="doctor">Doctor</option>
                    </select>
                </div>

                {/* Patient Fields */}
                {role === "patient" && (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Age
                            </label>
                            <input
                                type="number"
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
                                placeholder="e.g., 28"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Allergies (comma separated)
                            </label>
                            <input
                                type="text"
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                                value={allergies}
                                onChange={(e) => setAllergies(e.target.value)}
                                placeholder="Dust, Peanuts"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Doctor ID (optional)
                            </label>
                            <input
                                type="text"
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                                value={doctorId}
                                onChange={(e) => setDoctorId(e.target.value)}
                                placeholder="Assign a doctor"
                            />
                        </div>
                    </>
                )}

                {/* Doctor Fields */}
                {role === "doctor" && (
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Specialization
                        </label>
                        <input
                            type="text"
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                            value={specialization}
                            onChange={(e) => setSpecialization(e.target.value)}
                            placeholder="Cardiology, Neurology..."
                        />
                    </div>
                )}

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full mt-4 bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-lg transition-all shadow-md hover:shadow-lg"
                >
                    {loading ? "Creating Account..." : "Create Account"}
                </button>

                {/* Footer Link */}
                <p className="text-center text-sm text-slate-500 mt-4">
                    Already have an account?{" "}
                    <span
                        className="text-teal-600 font-semibold cursor-pointer"
                        onClick={() => navigate("/login")}
                    >
                        Sign In
                    </span>
                </p>
            </form>
        </div>
    );
};

export default Register;
