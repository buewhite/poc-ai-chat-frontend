# POC AI Chat — Frontend (Angular)

Angular 18 SPA สำหรับ POC AI Persona Chat

## Prerequisites

- Node.js >= 20
- Angular CLI (`npm install -g @angular/cli`)
- Firebase CLI (`npm install -g firebase-tools`)
- Firebase project ที่ enable Authentication (Google) + Hosting + Firestore

## ติดตั้งครั้งแรก

```bash
cd poc-ai-chat-frontend
npm install
```

## Configuration

1. คัดลอก `src/environments/environment.example.ts` เป็น `src/environments/environment.ts` และ `environment.prod.ts`
2. ใส่ค่า Firebase config ที่ได้จาก Firebase Console → Project Settings → Web App
3. แก้ `apiBaseUrl` ให้ตรงกับ Cloud Functions URL ของ backend
4. แก้ไข `firebase.json` และ `.firebaserc` ให้ตรงกับ project ID

## Run locally

```bash
npm start
# หรือ
ng serve
```

เปิด `http://localhost:4200`

> สำหรับการทดสอบ admin: เพิ่ม email ของคุณใน Firestore collection `admins/{your-email}` ก่อน login

## Build

```bash
ng build --configuration production
```

ผลลัพธ์อยู่ที่ `dist/poc-ai-chat-frontend/`

## Deploy ไป Firebase Hosting

```bash
firebase login
firebase deploy --only hosting
```

## โครงสร้างโปรเจค

ดูใน [`/ARCHITECTURE.md`](../ARCHITECTURE.md) ที่ root ของ workspace

## Path / Routing

| Path                    | Role         | Component                |
| ----------------------- | ------------ | ------------------------ |
| `/login`                | public       | LoginComponent           |
| `/personas`             | general+admin| PersonaSelectComponent   |
| `/chat/:personaId`      | general+admin| ChatComponent            |
| `/admin`                | admin        | AdminShellComponent      |
| `/admin/config`         | admin        | ConfigComponent          |
| `/admin/personas`       | admin        | PersonasComponent        |
| `/admin/test-persona`   | admin        | TestPersonaComponent     |
| `/admin/stats`          | admin        | StatsComponent           |
