import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  deleteDoc,
  getDocs,
  addDoc,
  query,
  where,
  serverTimestamp
} from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || ''
};

export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

let app = null;
let auth = null;
let db = null;
let storage = null;

if (isFirebaseConfigured) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
}

const LOCAL_FAV_KEY = 'animofolio_favourites';

export const FirebaseService = {
  isConfigured: isFirebaseConfigured,

  onAuthChange(cb) {
    if (!auth) {
      cb(null);
      return () => {};
    }
    return onAuthStateChanged(auth, cb);
  },

  async signIn(email, password) {
    if (!auth) {
      throw new Error('Firebase Auth is not configured in .env. Add VITE_FIREBASE_* keys to enable cloud sign-in.');
    }
    return signInWithEmailAndPassword(auth, email, password);
  },

  async signUp(email, password) {
    if (!auth) {
      throw new Error('Firebase Auth is not configured in .env.');
    }
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    if (db) {
      await setDoc(doc(db, 'users', cred.user.uid), {
        email: cred.user.email,
        role: 'researcher',
        createdAt: serverTimestamp()
      });
    }
    return cred;
  },

  async logout() {
    if (auth) await signOut(auth);
  },

  async getFavourites(uid) {
    if (db && uid) {
      const q = query(collection(db, 'favourites'), where('userId', '==', uid));
      const snap = await getDocs(q);
      return snap.docs.map((d) => d.data().animalId);
    }
    try {
      return JSON.parse(localStorage.getItem(LOCAL_FAV_KEY) || '[]');
    } catch {
      return [];
    }
  },

  async toggleFavourite(uid, animalId) {
    if (db && uid) {
      const favId = `${uid}_${animalId}`;
      const ref = doc(db, 'favourites', favId);
      const current = await this.getFavourites(uid);
      if (current.includes(animalId)) {
        await deleteDoc(ref);
        return false;
      } else {
        await setDoc(ref, { userId: uid, animalId, savedAt: serverTimestamp() });
        return true;
      }
    }
    const list = await this.getFavourites(null);
    const exists = list.includes(animalId);
    const next = exists ? list.filter((id) => id !== animalId) : [...list, animalId];
    localStorage.setItem(LOCAL_FAV_KEY, JSON.stringify(next));
    return !exists;
  },

  async submitContactToFirestore(payload) {
    if (!db) return null;
    return addDoc(collection(db, 'contact_submissions'), {
      ...payload,
      createdAt: serverTimestamp()
    });
  },

  getStorageInstance() {
    return storage;
  }
};
