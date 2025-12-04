// import { User, UserRole, WellnessGoal, Reminder } from '../types';

// // Initial Seed Data
// const MOCK_USERS: User[] = [
//   {
//     _id: 'provider-1',
//     name: 'Dr. Sarah Smith',
//     email: 'doctor@vitalsync.com',
//     role: UserRole.PROVIDER,
//     passwordHash: 'password',
//     specialization: 'General Practitioner'
//   },
//   {
//     _id: 'patient-1',
//     name: 'John Doe',
//     email: 'john@vitalsync.com',
//     role: UserRole.PATIENT,
//     passwordHash: 'password',
//     healthInfo: {
//       age: 45,
//       gender: 'Male',
//       allergies: ['Penicillin'],
//       medications: ['Lisinopril 10mg']
//     }
//   },
//   {
//     _id: 'patient-2',
//     name: 'Jane Roe',
//     email: 'jane@vitalsync.com',
//     role: UserRole.PATIENT,
//     passwordHash: 'password',
//     healthInfo: {
//       age: 32,
//       gender: 'Female',
//       allergies: [],
//       medications: []
//     }
//   }
// ];

// const MOCK_GOALS: WellnessGoal[] = [
//   { _id: 'g1', patientId: 'patient-1', date: new Date(Date.now() - 86400000 * 2).toISOString(), steps: 8500, sleepHours: 7, waterIntake: 2000, activeMinutes: 45, mood: 'Good' },
//   { _id: 'g2', patientId: 'patient-1', date: new Date(Date.now() - 86400000).toISOString(), steps: 10200, sleepHours: 6.5, waterIntake: 2500, activeMinutes: 60, mood: 'Energetic' },
//   { _id: 'g3', patientId: 'patient-1', date: new Date().toISOString(), steps: 4000, sleepHours: 8, waterIntake: 1200, activeMinutes: 15, mood: 'Tired' },
// ];

// const MOCK_REMINDERS: Reminder[] = [
//   { _id: 'r1', patientId: 'patient-1', text: 'Annual Physical Checkup', dueDate: new Date(Date.now() + 86400000 * 5).toISOString(), status: 'upcoming', type: 'appointment' },
//   { _id: 'r2', patientId: 'patient-1', text: 'Take Lisinopril', dueDate: new Date().toISOString(), status: 'missed', type: 'medication' },
//   { _id: 'r3', patientId: 'patient-2', text: 'Flu Shot', dueDate: new Date(Date.now() + 86400000 * 10).toISOString(), status: 'upcoming', type: 'appointment' },
// ];

// const PROVIDER_PATIENT_MAP = [
//   { providerId: 'provider-1', patientId: 'patient-1' },
//   { providerId: 'provider-1', patientId: 'patient-2' },
// ];

// // Helper to simulate DB delay
// const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// export const db = {
//   // Auth
//   login: async (email: string, password: string): Promise<User | null> => {
//     await delay(500);
//     const user = MOCK_USERS.find(u => u.email === email && u.passwordHash === password);
//     return user || null;
//   },

//   register: async (user: Omit<User, '_id'> & { passwordHash: string }): Promise<User> => {
//     await delay(500);
//     const newUser = { ...user, _id: `user-${Date.now()}` };
//     MOCK_USERS.push(newUser);
//     return newUser;
//   },

//   // Goals
//   getGoals: async (patientId: string): Promise<WellnessGoal[]> => {
//     await delay(300);
//     return MOCK_GOALS.filter(g => g.patientId === patientId).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
//   },
  
//   addGoal: async (goal: Omit<WellnessGoal, '_id'>): Promise<WellnessGoal> => {
//     await delay(300);
//     const newGoal = { ...goal, _id: `goal-${Date.now()}` };
//     MOCK_GOALS.push(newGoal);
//     return newGoal;
//   },

//   // Reminders
//   getReminders: async (patientId: string): Promise<Reminder[]> => {
//     await delay(300);
//     return MOCK_REMINDERS.filter(r => r.patientId === patientId);
//   },
  
//   toggleReminder: async (reminderId: string): Promise<void> => {
//      await delay(200);
//      const rem = MOCK_REMINDERS.find(r => r._id === reminderId);
//      if (rem) {
//          rem.status = rem.status === 'completed' ? 'upcoming' : 'completed';
//      }
//   },

//   // Provider
//   getAssignedPatients: async (providerId: string): Promise<User[]> => {
//     await delay(400);
//     const patientIds = PROVIDER_PATIENT_MAP.filter(m => m.providerId === providerId).map(m => m.patientId);
//     return MOCK_USERS.filter(u => patientIds.includes(u._id));
//   }
// };
