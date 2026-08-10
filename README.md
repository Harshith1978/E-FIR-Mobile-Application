# 🛡️ Suraksha e-FIR

### A Full-Stack Mobile Application for Online FIR Submission

Suraksha e-FIR is a full-stack mobile application that allows citizens to submit FIR complaints digitally using their mobile devices. Users can create an account, authenticate securely, submit complaint details along with their current GPS location and evidence files, and track the status of their complaint using a generated reference number.

> **Note:** This project is a functional MVP developed for educational and demonstration purposes. It is not an officially integrated government FIR registration system.

---

## 🚀 Features

### 👤 Citizen Features

- User registration and login
- JWT-based authentication
- Submit FIR complaints digitally
- Capture current GPS location
- Upload supporting evidence files
- Generate a unique FIR reference number
- Track complaint status
- View submitted complaint details

### 📍 Location Services

- Requests device location permission
- Captures current latitude and longitude
- Associates the location with the submitted complaint

### 📎 Evidence Upload

- Supports real multipart file uploads
- Evidence files are stored locally in the MVP
- Uploaded files are associated with the corresponding complaint

### 🔐 Security

- JWT-protected APIs
- Password hashing
- Protected FIR submission endpoint
- Environment variables for sensitive configuration

---

## 🏗️ Technology Stack

| Layer | Technology |
|---|---|
| Mobile App | React Native + Expo |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Authentication | JWT |
| Password Security | bcrypt |
| Location | Expo Location |
| File Upload | Multer |
| API | REST API |

---

## 📱 Application Flow

```text
User
  │
  ▼
Create Account / Login
  │
  ▼
JWT Authentication
  │
  ▼
Create FIR
  │
  ├── Complaint Details
  ├── GPS Location
  └── Evidence Files
  │
  ▼
Express REST API
  │
  ├── MongoDB
  └── File Storage
  │
  ▼
Generate Reference Number
  │
  ▼
Track FIR Status


📂 Project Structure
suraksha-e-fir/
│
├── client/
│   ├── app/
│   ├── components/
│   ├── assets/
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── src/
│   ├── uploads/
│   ├── .env.example
│   └── package.json
│
├── README.md
└── .gitignore


⚙️ Getting Started
1. Prerequisites

Make sure you have installed:

Node.js
npm
MongoDB or MongoDB Atlas
Expo Go
Android Studio (optional)
Git
2. Clone the Repository
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd suraksha-e-fir
3. Configure the Backend

Navigate to the server directory:

cd server
npm install

Create a .env file from .env.example.

Windows PowerShell
Copy-Item .env.example .env

Configure the .env file:

PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_strong_secret
4. Start the API
npm run dev

The API should now be available at:

http://localhost:4000
📱 Mobile Application Setup

Open another terminal:

cd client
npm install

Create:

client/.env

Add your API URL.

Android Emulator
EXPO_PUBLIC_API_URL=http://10.0.2.2:4000/api
Physical Android / iOS Device

Use your computer's local network IP address:

EXPO_PUBLIC_API_URL=http://192.168.1.20:4000/api

Replace 192.168.1.20 with your computer's actual LAN IP address.

Make sure your phone and computer are connected to the same Wi-Fi network.

▶️ Start the Mobile App
npx expo start

Then:

Scan the QR code using Expo Go
Press a to launch Android
Press i to launch iOS
🔌 API Overview
Method	Endpoint	Authentication	Description
POST	/api/auth/register	No	Create user account
POST	/api/auth/login	No	Authenticate user
POST	/api/reports	JWT	Submit FIR
GET	/api/reports/:reference	No / Configured	Retrieve FIR status

Update this table if the exact API routes in your implementation are different.

🗄️ Database

The application uses MongoDB with Mongoose.

A typical FIR record contains:

Reference Number
User ID
Complaint Details
Incident Location
Latitude
Longitude
Evidence Files
Status
Created At
Updated At
📎 Evidence Storage

For this MVP, uploaded evidence files are stored locally:

server/uploads/

For production deployment, this should be replaced with secure cloud/object storage with encryption, access controls, retention policies, and audit logging.

🔐 Security Considerations

This project demonstrates authentication and protected APIs, but it should not be considered production-ready for handling real criminal complaints or sensitive evidence.

Before public or official deployment, the following should be implemented:

OTP/mobile-number verification
Strong password and account policies
Rate limiting
Input validation and sanitization
Secure HTTPS deployment
Encrypted evidence storage
Role-based access control
Police/staff administration portal
Audit logging
Evidence access controls
Data retention and deletion policies
Backup and disaster recovery
Accessibility and multilingual support
Legal and regulatory review
Official police/government system integration
⚠️ Disclaimer

Suraksha e-FIR is an educational and demonstration project.

It is not an official government FIR registration system and does not legally register an FIR with any police department.

The application is intended to demonstrate how a digital complaint submission workflow could be implemented using modern mobile and backend technologies.

Do not upload real criminal complaints, personally identifiable information, or sensitive evidence to an unapproved deployment of this MVP.

🔮 Future Enhancements
👮 Police/Admin Dashboard
📲 OTP-based Authentication
🔔 Push Notifications
📧 Email/SMS Notifications
🗺️ Interactive Incident Map
📝 Complaint Management Workflow
📊 Admin Analytics Dashboard
🌐 Multi-language Support
♿ Accessibility Improvements
☁️ Secure Cloud Evidence Storage
🔍 Advanced Complaint Tracking
🧾 PDF Complaint Acknowledgement
🔐 Role-Based Access Control
📋 Complete Audit Trail
🏛️ Government/Police System Integration
🎯 Project Objective

The objective of Suraksha e-FIR is to demonstrate a digital-first approach to complaint submission by reducing manual paperwork, improving accessibility, capturing incident location information, and providing citizens with a reference-based complaint tracking mechanism.

💡 Why Suraksha e-FIR?

Traditional complaint submission processes can involve:

Manual paperwork
Multiple visits to police stations
Difficulty tracking complaint progress
Lack of centralized digital records
Limited accessibility for citizens

Suraksha e-FIR demonstrates how these processes can be streamlined through a mobile-first digital platform.

🧪 Project Status

Current Status: Functional MVP

The current version supports:

✅ User Registration
✅ User Login
✅ JWT Authentication
✅ FIR Submission
✅ GPS Location Capture
✅ Evidence File Upload
✅ MongoDB Storage
✅ FIR Reference Number Generation
✅ Complaint Status Retrieval


