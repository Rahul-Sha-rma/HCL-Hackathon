# HCL-Hackathon

# 🏥 Healthcare Wellness & Preventive Care Portal

A full-stack web application that helps patients track wellness goals and preventive care reminders, while allowing healthcare providers to monitor patient compliance.  
The solution focuses on *security, personalization, and healthcare data protection*, as required in the hackathon problem statement.

---

## 1. Objectives

- Provide *secure authentication* for patients and healthcare providers (role-based access).
- Allow patients to:
  - Track wellness goals (steps, sleep, water intake, active time, etc.).
  - View preventive care reminders and health tips.
  - Manage their profile and basic health information.
- Allow healthcare providers to:
  - View assigned patients and their compliance status.
  - Drill down into individual patient wellness logs and basic health profile.
- Expose a *publicA health information* page with general health articles.
- Ensure proper authorization and authentication using *JWT*.
- Deploy frontend and backend using *Vercel* and *Heroku, with database on **MongoDB Atlas*.

---

## 2. Tech Stack

### Frontend
- *React.js / Next.js*
- React Router (if using pure React)
- CSS Modules / Sass / TailwindCSS

### Backend
- *Node.js + Express.js*
- JWT authentication
- bcrypt password hashing

### Database
- *MongoDB Atlas* (NoSQL)

### Cloud & DevOps
- *Frontend:* Vercel  
- *Backend:* Heroku / Render / Railway  
- *Database:* MongoDB Atlas  

---

## 3. High-Level Architecture

### Layered Architecture

#### *1. Client Layer (Frontend – React/Next.js)*
- Login / Register (Patient + Doctor)
- Patient Dashboard (Goals, Reminders, Health Tips)
- Doctor Dashboard (Assigned Patients + Compliance Status)
- Profile Management
- Public Health Info Page

#### *2. API Layer (Backend – Express.js)*
- JWT Authentication + Refresh
- Role-based Authorization (Patient vs Provider)
- API Routes:
  - /auth
  - /users
  - /goals
  - /reminders
  - /provider
  - /health-info
- Logging, validation, error handling

#### *3. Database Layer (MongoDB)*
- Users (patients and doctors)
- Wellness goals
- Reminders
- Provider-patient mapping
- Static health content

---

## 4. Data Models (Completed)

The system uses *five main collections*:

### 🔹 1. Users Collection  
> Stores both patients and doctors using a shared schema with a role field.

| Field | Type | Description |
|--------|------|-------------|
| _id | ObjectId | Unique user ID |
| name | String | User's full name |
| email | String | Login email |
| passwordHash | String | Hashed password |
| role | String | "patient" or "provider" |
| age | Number | Optional |
| gender | String | Optional |
| specialization | String | For doctors only |
| healthInfo | Object | Patient health data |
| healthInfo.allergies | [String] | Allergies |
| healthInfo.medications | [String] | Medications |
| wellnessGoals | [ObjectId] | FKs → WellnessGoals |
| reminders | [ObjectId] | FKs → Reminders |
| createdAt | Date | Creation date |
| updatedAt | Date | Update timestamp |

---

### 🔹 2. WellnessGoals Collection  
> Stores daily patient goal logs.

| Field | Type | Description |
|--------|------|-------------|
| _id | ObjectId | Log ID |
| patientId | ObjectId | FK → Users |
| date | Date | Log date |
| steps | Number | Steps taken |
| activeMinutes | Number | Active time |
| sleepHours | Number | Sleep duration |
| waterIntake | Number | Water in liters/ml |
| caloriesBurned | Number | Optional |
| goalCompletion | Number | % completion |
| createdAt | Date | Timestamp |

---

### 🔹 3. Reminders Collection  
> Stores scheduled preventive care reminders.

| Field | Type | Description |
|--------|------|-------------|
| _id | ObjectId | Reminder ID |
| patientId | ObjectId | FK → Users |
| text | String | Reminder text |
| dueDate | Date | Date of reminder |
| status | String | "upcoming", "completed", "missed" |
| createdAt | Date | Timestamp |

---

### 🔹 4. ProviderPatientMap Collection  
> Maps doctors to assigned patients.

| Field | Type | Description |
|--------|------|-------------|
| _id | ObjectId | Relationship ID |
| providerId | ObjectId | FK → Users (role="provider") |
| patientId | ObjectId | FK → Users (role="patient") |
| assignedAt | Date | Timestamp |

---

### 🔹 5. HealthTips Collection (Optional)
> Used for daily rotating health tips.

| Field | Type | Description |
|--------|------|-------------|
| _id | ObjectId | Tip ID |
| title | String | Tip title |
| content | String | Tip text |
| createdAt | Date | Timestamp |

---

## 5. API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/register | Create new patient or provider |
| POST | /auth/login | Login + JWT issue |

### Patient Features
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /users/me | Get profile |
| PUT | /users/me | Update profile |
| GET | /goals/today | Today's wellness stats |
| POST | /goals | Log wellness goals |
| GET | /reminders | List preventive reminders |

### Provider Features
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /provider/patients | List assigned patients |
| GET | /provider/patient/:id/status | Compliance overview |

### Public Info
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /health-info | Static health articles |

---
