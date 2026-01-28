import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAT3DMuy4IdDRU_k3bnWmsiwuovStszwss",
  authDomain: "humedales-colombia.firebaseapp.com",
  projectId: "humedales-colombia",
  appId: "1:343645218545:web:606813c7cd15013d61eb50",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
