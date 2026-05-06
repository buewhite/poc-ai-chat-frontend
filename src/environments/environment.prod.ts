// Production environment - REPLACE values before deploy
export const environment = {
  production: true,
  apiBaseUrl: 'https://REGION-PROJECT_ID.cloudfunctions.net/api',
  firebase: {
    apiKey: 'REPLACE_ME',
    authDomain: 'REPLACE_ME.firebaseapp.com',
    projectId: 'REPLACE_ME',
    storageBucket: 'REPLACE_ME.appspot.com',
    messagingSenderId: 'REPLACE_ME',
    appId: 'REPLACE_ME'
  }
};
