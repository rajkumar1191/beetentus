export const ENV = process.env.NODE_ENV || 'development';

export const firebaseDev = {
  apiKey: "DEV_API_KEY",
  authDomain: "DEV_PROJECT.firebaseapp.com",
  projectId: "DEV_PROJECT_ID",
  storageBucket: "DEV_PROJECT_ID.appspot.com",
  messagingSenderId: "DEV_SENDER_ID",
  appId: "DEV_APP_ID"
};

export const firebaseProd = {
  apiKey: "PROD_API_KEY",
  authDomain: "PROD_PROJECT.firebaseapp.com",
  projectId: "PROD_PROJECT_ID",
  storageBucket: "PROD_PROJECT_ID.appspot.com",
  messagingSenderId: "PROD_SENDER_ID",
  appId: "PROD_APP_ID"
};

export const API = (ENV === 'development') ? 'http://localhost:5001/<proj>/us-central1/api' : 'https://us-central1-<proj>.cloudfunctions.net/api';
