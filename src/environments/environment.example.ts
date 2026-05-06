// คัดลอกไฟล์นี้เป็น environment.ts และ environment.prod.ts จากนั้นใส่ค่าจริง
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8080/api',
  firebase: {
    apiKey: 'REPLACE_ME',
    authDomain: 'REPLACE_ME.firebaseapp.com',
    projectId: 'REPLACE_ME',
    storageBucket: 'REPLACE_ME.appspot.com',
    messagingSenderId: 'REPLACE_ME',
    appId: 'REPLACE_ME'
  }
};
