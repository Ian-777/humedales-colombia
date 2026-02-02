import { initializeApp } from 'firebase/app';

import {
  initializeAuth,
  getReactNativePersistence,
} from 'firebase/auth';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { getFirestore } from 'firebase/firestore';

/* =========================
   CONFIGURACIÓN FIREBASE
   ========================= */
const firebaseConfig = {
  apiKey: "AIzaSyAT3DMuy4IdDRU_k3bnWmsiwuovStszwss",
  authDomain: "humedales-colombia.firebaseapp.com",
  projectId: "humedales-colombia",
  storageBucket: "humedales-colombia.firebasestorage.app",
  messagingSenderId: "343645218545",
  appId: "1:343645218545:web:606813c7cd15013d61eb50"
};

/* =========================
   INICIALIZAR APP (PRIMERO)
   ========================= */
const app = initializeApp(firebaseConfig);

/* =========================
   AUTH (REACT NATIVE)
   ========================= */
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

/* =========================
   FIRESTORE
   ========================= */
export const db = getFirestore(app);
