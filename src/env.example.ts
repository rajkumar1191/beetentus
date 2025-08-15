export const ENV = {
  MODE: process.env.NODE_ENV || "development",
  API_BASE_DEV: "http://127.0.0.1:5001/<your-project-id>/us-central1/api",
  API_BASE_PROD: "https://us-central1-<your-project-id>.cloudfunctions.net/api",
  get API_BASE() {
    return (this.MODE === "development") ? this.API_BASE_DEV : this.API_BASE_PROD;
  },
  firebase: {
    apiKey: "YOUR_FIREBASE_API_KEY",
    authDomain: "YOUR_FIREBASE_AUTH_DOMAIN",
    projectId: "YOUR_FIREBASE_PROJECT_ID",
    storageBucket: "YOUR_FIREBASE_STORAGE_BUCKET",
    messagingSenderId: "YOUR_FIREBASE_SENDER_ID",
    appId: "YOUR_FIREBASE_APP_ID"
  }
};
