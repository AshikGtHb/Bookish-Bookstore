import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  // I have removed the actual config values for security reasons.
  // Replace the placeholders with your actual Firebase project configuration.
  //-Ashik
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);