# Suraksha e-FIR — working mobile application

This is a runnable full-stack MVP, not a screen-only mock-up. Citizens can create an account, sign in, submit an FIR with their phone's current location and evidence files, then retrieve the live status using the generated reference number.

## What is included

- **Mobile client:** Expo + React Native, suitable for Android and iOS.
- **API:** Express REST API with JWT-protected report creation.
- **Database:** MongoDB through Mongoose.
- **Evidence:** real multipart file uploads, stored locally under `server/uploads` for this MVP.
- **Location:** device permission plus `expo-location` GPS coordinates.

## Run it locally

1. Install and start MongoDB, or create a free MongoDB Atlas database.
2. In `server`, copy `.env.example` to `.env`, set a strong `JWT_SECRET`, and set `MONGODB_URI`.
3. Start the API:

   ```powershell
   cd server
   npm install
   npm run dev
   ```

4. In a second terminal, configure `client/.env` with the API URL visible to your phone. For an Android emulator use `http://10.0.2.2:4000/api`; for a physical phone use your computer's LAN address, e.g. `http://192.168.1.20:4000/api`.
5. Start the app:

   ```powershell
   cd client
   npm install
   npx expo start
   ```

Use Expo Go to scan the QR code, or launch Android/iOS from Expo's terminal UI.

## Product boundaries before public launch

This is a functional MVP, but an official FIR service needs a formal police workflow, legal review, encrypted object storage (rather than local disk), OTP/SMS verification, rate limiting, audit logs, retention policies, accessibility/language review, and a secure staff portal to update reports. Do not represent an MVP submission as a legally registered FIR until those integrations are approved.

