import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../App";
import { User, WellnessGoal } from "../../types";
import {
  Users,
  AlertTriangle,
  CheckCircle,
  ChevronRight,
  Activity,
} from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

export const ProviderDashboard: React.FC = () => {
  const { user, token } = useContext(AuthContext);
  const [patients, setPatients] = useState<User[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [patientGoals, setPatientGoals] = useState<WellnessGoal[]>([]);
  const [aiAnalysis, setAiAnalysis] = useState<string>("");

  // Load doctor patients
  useEffect(() => {
    const fetchPatients = async () => {
      if (!token) return;

      try {
        const res = await axios.get("http://localhost:4000/api/doctor/patients", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setPatients(res.data.patients);
      } catch (err) {
        console.error("Failed to load patients:", err);
      }
    };

    fetchPatients();
  }, [token]);

  // Handle patient selection
  const handleSelectPatient = async (patient: User) => {
    setSelectedPatientId(patient._id);
    setAiAnalysis("Analyzing patient risk factors...");

    try {
      const res = await axios.get(
        `http://localhost:4000/api/patient/${patient._id}/goals`
      );
      setPatientGoals(res.data.goals);
    } catch (err) {
      console.error("Failed to load patient goals:", err);
    }

    // Fake AI risk analysis for now (replace later)
    setTimeout(() => {
      setAiAnalysis(
        "Patient shows stable activity levels. No immediate health risks detected."
      );
    }, 1200);
  };

  const selectedPatient = patients.find((p) => p._id === selectedPatientId);

  return (
    <div className="grid lg:grid-cols-3 gap-6 h-[calc(100vh-100px)]">
      {/* Patient List */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50">
          <h2 className="font-bold text-slate-800 flex items-center gap-2">
            <Users className="w-5 h-5 text-teal-600" />
            My Patients ({patients.length})
          </h2>
        </div>

        <div className="overflow-y-auto flex-1">
          {patients.map((p) => (
            <div
              key={p._id}
              onClick={() => handleSelectPatient(p)}
              className={`p-4 border-b border-slate-50 cursor-pointer transition-colors hover:bg-slate-50 flex items-center justify-between ${selectedPatientId === p._id
                  ? "bg-teal-50 border-l-4 border-l-teal-600"
                  : ""
                }`}
            >
              <div>
                <p className="font-medium text-slate-800">{p.name}</p>
                <p className="text-xs text-slate-500">{p.email}</p>
              </div>
              <ChevronRight
                className={`w-4 h-4 ${selectedPatientId === p._id ? "text-teal-600" : "text-slate-300"
                  }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Patient Detail */}
      <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col">
        {!selectedPatient ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-400">
            <Activity className="w-16 h-16 mb-4 opacity-20" />
            <p>Select a patient to view their records and compliance.</p>
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            {/* Header */}
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">{selectedPatient.name}</h2>

                <div className="flex gap-4 mt-2 text-sm text-slate-500">
                  <span>Age: {selectedPatient.age || "N/A"}</span>
                  <span>Allergies: {selectedPatient.allergies?.join(", ") || "None"}</span>
                </div>
              </div>

              <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                <CheckCircle className="w-4 h-4" /> Compliant
              </div>
            </div>

            {/* AI Risk */}
            <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg">
              <h4 className="text-amber-800 font-bold text-sm uppercase flex items-center gap-2 mb-1">
                <AlertTriangle className="w-4 h-4" />
                AI Risk Assessment
              </h4>
              <p className="text-amber-900 text-sm">{aiAnalysis}</p>
            </div>

            {/* Medical Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <h4 className="font-semibold text-slate-700 text-sm mb-2">Medications</h4>
                <ul className="list-disc list-inside text-sm text-slate-600">
                  {selectedPatient?.medications?.length ? (
                    selectedPatient.medications.map((m) => <li key={m}>{m}</li>)
                  ) : (
                    <li>None</li>
                  )}
                </ul>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <h4 className="font-semibold text-slate-700 text-sm mb-2">Allergies</h4>
                <ul className="list-disc list-inside text-sm text-slate-600">
                  {selectedPatient?.allergies?.length ? (
                    selectedPatient.allergies.map((a) => <li key={a}>{a}</li>)
                  ) : (
                    <li>No allergies</li>
                  )}
                </ul>
              </div>
            </div>

            {/* Activity Trends */}
            <div className="flex-1 min-h-[200px]">
              <h4 className="font-semibold text-slate-700 mb-4">
                Activity Trends (Last 7 Logs)
              </h4>

              {patientGoals.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={patientGoals.slice(-7)}>
                    <Line
                      type="monotone"
                      dataKey="steps"
                      stroke="#0d9488"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="activeMinutes"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-400 text-sm italic">
                  No activity logs found.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
