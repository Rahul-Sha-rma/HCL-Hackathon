import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../App";
import { WellnessGoal, Reminder, User } from "../../types";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import {
    PlusCircle,
    Sparkles,
    CheckCircle,
    Circle,
    Droplets,
    Footprints,
    Moon,
} from "lucide-react";

export const PatientDashboard: React.FC = () => {
    const { user, token } = useContext(AuthContext);

    const [goals, setGoals] = useState<WellnessGoal[]>([]);
    const [reminders, setReminders] = useState<Reminder[]>([]);
    const [doctors, setDoctors] = useState<User[]>([]);
    const [aiTip, setAiTip] = useState<string>("");

    const [doctorId, setDoctorId] = useState<string>(user?.doctorId || "");

    const [entry, setEntry] = useState({
        steps: "",
        sleepHours: "",
        waterIntake: "",
        activeMinutes: "",
    });

    // ================================
    // 🔹 LOAD LOGS + REMINDERS + DOCTORS
    // ================================
    useEffect(() => {
        if (!user || !token) return;

        const fetchData = async () => {
            try {
                const resGoals = await axios.get(
                    `http://localhost:4000/api/patient/${user._id}/goals`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                setGoals(resGoals.data.goals || []);

                const resRem = await axios.get(
                    `http://localhost:4000/api/patient/${user._id}/reminders`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                setReminders(resRem.data.reminders || []);

                // Fetch doctors ONLY if patient has no doctor assigned
                if (!user.doctorId) {
                    const resDocs = await axios.get("http://localhost:4000/api/doctor/list", {
                        headers: { Authorization: `Bearer ${token}` },
                    });
                    setDoctors(resDocs.data.doctors || []);
                }
            } catch (err) {
                console.error("Failed to load dashboard data:", err);
            }
        };

        fetchData();
    }, [user, token]);

    // ================================
    // 🔹 ASSIGN DOCTOR
    // ================================
    const assignDoctor = async () => {
        if (!doctorId || !user) return;

        try {
            await axios.post(
                "http://localhost:4000/api/assign",
                { patientId: user._id, doctorId },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            // Update UI
            user.doctorId = doctorId;
            setDoctorId(doctorId);

            alert("Doctor assigned successfully.");
        } catch (err) {
            console.error("Error assigning doctor:", err);
        }
    };

    // ================================
    // 🔹 ADD NEW DAILY LOG
    // ================================
    const handleLogData = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !token) return;

        const newLog = {
            steps: Number(entry.steps),
            sleepHours: Number(entry.sleepHours),
            waterIntake: Number(entry.waterIntake),
            activeMinutes: Number(entry.activeMinutes),
        };

        try {
            const res = await axios.post(
                `http://localhost:4000/api/patient/${user._id}/goals`,
                newLog,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setGoals((prev) => [...prev, res.data.goal]);
            setEntry({ steps: "", sleepHours: "", waterIntake: "", activeMinutes: "" });
        } catch (err) {
            console.error("Failed saving wellness log:", err);
        }
    };

    // ================================
    // 🔹 TOGGLE REMINDER STATUS
    // ================================
    const toggleReminder = async (id: string) => {
        if (!user || !token) return;

        try {
            await axios.post(
                `http://localhost:4000/api/patient/${user._id}/reminders/${id}/toggle`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setReminders((prev) =>
                prev.map((r) =>
                    r._id === id
                        ? { ...r, status: r.status === "completed" ? "upcoming" : "missed" }
                        : r
                )
            );
        } catch (err) {
            console.error("Toggle reminder failed:", err);
        }
    };

    // ================================
    // 🔹 WEEKLY PROGRESS CHART DATA
    // ================================
    const chartData = goals
        .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
        .slice(-7)
        .map((g) => ({
            date: new Date(g.createdAt).toLocaleDateString("en-US", { weekday: "short" }),
            steps: g.steps,
            water: g.waterIntake,
            sleep: g.sleepHours,
        }));

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-2xl font-bold text-slate-800">
                    Welcome back, {user?.name.split(" ")[0]}
                </h1>
                <p className="text-slate-500">Your health summary is below.</p>
            </header>

            {/* ================================
                🔹 SHOW DOCTOR SELECT IF NOT ASSIGNED
            ================================= */}
            {!user?.doctorId && (
                <div className="bg-white p-5 rounded-xl border shadow-sm">
                    <h3 className="font-bold text-slate-700 mb-3">Choose Your Doctor</h3>

                    {doctors.length === 0 ? (
                        <p className="text-sm text-slate-500">Loading doctors...</p>
                    ) : (
                        <>
                            <select
                                className="w-full p-2 border rounded-lg"
                                value={doctorId}
                                onChange={(e) => setDoctorId(e.target.value)}
                            >
                                <option value="">Select doctor...</option>
                                {doctors.map((doc) => (
                                    <option key={doc._id} value={doc._id}>
                                        {doc.name} — {doc.specialization}
                                    </option>
                                ))}
                            </select>

                            <button
                                onClick={assignDoctor}
                                className="w-full mt-3 bg-teal-600 text-white py-2 rounded-lg"
                            >
                                Assign Doctor
                            </button>
                        </>
                    )}
                </div>
            )}

            {/* ================================
                🔹 MAIN DASHBOARD GRID
            ================================= */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Main Stats */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Quick Stats */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-white p-4 rounded-xl border shadow-sm">
                            <div className="flex items-center gap-2 text-orange-500 mb-2">
                                <Footprints className="w-5 h-5" />
                                <span className="font-semibold text-sm">Steps</span>
                            </div>
                            <p className="text-2xl font-bold text-slate-800">
                                {goals.length ? goals[goals.length - 1].steps : 0}
                            </p>
                        </div>

                        <div className="bg-white p-4 rounded-xl border shadow-sm">
                            <div className="flex items-center gap-2 text-blue-500 mb-2">
                                <Droplets className="w-5 h-5" />
                                <span className="font-semibold text-sm">Water</span>
                            </div>
                            <p className="text-2xl font-bold text-slate-800">
                                {goals.length ? goals[goals.length - 1].waterIntake : 0} ml
                            </p>
                        </div>

                        <div className="bg-white p-4 rounded-xl border shadow-sm">
                            <div className="flex items-center gap-2 text-indigo-500 mb-2">
                                <Moon className="w-5 h-5" />
                                <span className="font-semibold text-sm">Sleep</span>
                            </div>
                            <p className="text-2xl font-bold text-slate-800">
                                {goals.length ? goals[goals.length - 1].sleepHours : 0} hrs
                            </p>
                        </div>
                    </div>

                    {/* Weekly Progress Chart */}
                    <div className="bg-white p-6 rounded-xl border shadow-sm">
                        <h3 className="text-lg font-bold text-slate-800 mb-4">
                            Weekly Progress
                        </h3>

                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="date" />
                                    <YAxis />
                                    <Tooltip />
                                    <Line type="monotone" dataKey="steps" stroke="#f97316" strokeWidth={2} />
                                    <Line type="monotone" dataKey="water" stroke="#3b82f6" strokeWidth={2} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Sidebar: Log + Reminders */}
                <div className="space-y-6">
                    {/* Log Activity */}
                    <div className="bg-white p-6 rounded-xl border shadow-sm">
                        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <PlusCircle className="w-5 h-5 text-teal-600" />
                            Log Today
                        </h3>

                        <form onSubmit={handleLogData} className="space-y-3">
                            <input
                                required
                                type="number"
                                placeholder="Steps"
                                className="w-full p-2 border rounded-lg"
                                value={entry.steps}
                                onChange={(e) => setEntry({ ...entry, steps: e.target.value })}
                            />

                            <input
                                required
                                type="number"
                                placeholder="Sleep hours"
                                className="w-full p-2 border rounded-lg"
                                value={entry.sleepHours}
                                onChange={(e) => setEntry({ ...entry, sleepHours: e.target.value })}
                            />

                            <input
                                required
                                type="number"
                                placeholder="Water intake (ml)"
                                className="w-full p-2 border rounded-lg"
                                value={entry.waterIntake}
                                onChange={(e) => setEntry({ ...entry, waterIntake: e.target.value })}
                            />

                            <input
                                required
                                type="number"
                                placeholder="Active minutes"
                                className="w-full p-2 border rounded-lg"
                                value={entry.activeMinutes}
                                onChange={(e) => setEntry({ ...entry, activeMinutes: e.target.value })}
                            />

                            <button className="w-full bg-teal-600 text-white py-2 rounded-lg">
                                Save Log
                            </button>
                        </form>
                    </div>

                    {/* Reminders */}
                    <div className="bg-white p-6 rounded-xl border shadow-sm">
                        <h3 className="text-lg font-bold text-slate-800 mb-4">Reminders</h3>

                        <div className="space-y-3">
                            {reminders.length === 0 ? (
                                <p className="text-sm text-slate-400 italic">
                                    No pending reminders.
                                </p>
                            ) : (
                                reminders.map((rem) => (
                                    <div
                                        key={rem._id}
                                        className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg cursor-pointer"
                                        onClick={() => toggleReminder(rem._id)}
                                    >
                                        {rem.status === "completed" ? (
                                            <CheckCircle className="w-5 h-5 text-teal-500" />
                                        ) : (
                                            <Circle className="w-5 h-5 text-slate-400" />
                                        )}

                                        <div>
                                            <p
                                                className={`text-sm ${rem.status === "completed"
                                                        ? "line-through text-slate-400"
                                                        : "text-slate-700"
                                                    }`}
                                            >
                                                {rem.text}
                                            </p>
                                            <p className="text-xs text-slate-400">
                                                {new Date(rem.dueDate).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
