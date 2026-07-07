/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, doc, setDoc, getDocs, collection } from 'firebase/firestore';
import { QuizSession } from '../types';

// ============================================================================
// ISOLATED FIREBASE CONFIGURATION SECTION
// Paste your Firebase Web Config credentials here when you are ready to go live.
// ============================================================================
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
};

let db: any = null;
let isFirebaseConfigured = false;

// Safe lazy initialization to prevent startup crashes when config is missing
export function initFirebase() {
  if (db) return db;

  // Verify if the config contains actual user-provided keys rather than placeholders
  const hasRealConfig = firebaseConfig.projectId && 
                        firebaseConfig.projectId !== "YOUR_PROJECT_ID" && 
                        firebaseConfig.apiKey !== "YOUR_API_KEY";

  if (hasRealConfig) {
    try {
      if (getApps().length === 0) {
        const app = initializeApp(firebaseConfig);
        db = getFirestore(app);
        isFirebaseConfigured = true;
        console.log("Firebase Firestore initialized successfully.");
      } else {
        db = getFirestore();
        isFirebaseConfigured = true;
      }
    } catch (error) {
      console.error("Firebase initialization failed:", error);
    }
  } else {
    console.log("Firebase is not configured. Falling back to secure LocalStorage database.");
  }
  return db;
}

export function isCloudPersistenceEnabled(): boolean {
  initFirebase();
  return isFirebaseConfigured;
}

// ============================================================================
// LOCAL PERSISTENCE BACKUP (LOCALSTORAGE)
// ============================================================================
const LOCAL_STORAGE_KEY = 'math_quiz_submissions_v1';

export function getLocalSubmissions(): QuizSession[] {
  try {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Failed to read from local cache', e);
    return [];
  }
}

export function saveLocalSubmission(session: QuizSession) {
  try {
    const list = getLocalSubmissions();
    // Prevent duplicate entries by checking the unique Certificate ID
    const exists = list.some(item => item.id === session.id);
    if (!exists) {
      list.unshift(session);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(list));
    }
  } catch (e) {
    console.error('Failed to save to local cache', e);
  }
}

// ============================================================================
// MANDATORY FIRESTORE ERROR HANDLING (As specified in Skill guidelines)
// ============================================================================
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: null,
      email: null,
      emailVerified: null,
      isAnonymous: null,
      tenantId: null,
      providerInfo: []
    },
    operationType,
    path
  };
  console.error('Firestore Error details: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// ============================================================================
// DATABASE ACTIONS
// ============================================================================

/**
 * Saves a new quiz result submission. Always writes to localStorage local cache
 * and attempts cloud sync if Firebase is configured.
 */
export async function saveSubmission(session: QuizSession): Promise<boolean> {
  // Always persist locally first to guarantee zero data loss
  saveLocalSubmission(session);

  const firestoreDb = initFirebase();
  if (isFirebaseConfigured && firestoreDb) {
    const docPath = `submissions/${session.id}`;
    try {
      const docRef = doc(firestoreDb, 'submissions', session.id);
      await setDoc(docRef, {
        studentName: session.studentInfo.name,
        grade: session.studentInfo.grade,
        class: session.studentInfo.class,
        seatNumber: session.studentInfo.seatNumber || '',
        score: Number(session.score),
        totalQuestions: Number(session.totalQuestions),
        percentage: Number(session.percentage),
        performanceLevel: session.performanceLevel,
        date: session.date,
        time: session.time,
        certificateId: session.id
      });
      console.log(`Saved submission ${session.id} successfully to cloud Firestore.`);
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, docPath);
    }
  }
  return false;
}

/**
 * Retrieves all student quiz submissions. Fetches from Firestore if available,
 * falling back to local storage cache otherwise.
 */
export async function fetchAllSubmissions(): Promise<QuizSession[]> {
  const firestoreDb = initFirebase();
  if (isFirebaseConfigured && firestoreDb) {
    const colPath = 'submissions';
    try {
      const querySnapshot = await getDocs(collection(firestoreDb, 'submissions'));
      const submissions: QuizSession[] = [];
      querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        submissions.push({
          id: docSnap.id,
          studentInfo: {
            name: data.studentName || '',
            grade: data.grade || '',
            class: data.class || '',
            seatNumber: data.seatNumber || ''
          },
          score: data.score || 0,
          totalQuestions: data.totalQuestions || 10,
          percentage: data.percentage || 0,
          performanceLevel: data.performanceLevel || 'NeedsImprovement',
          date: data.date || '',
          time: data.time || '',
          answers: {}
        });
      });
      
      // Merge with any local cache submissions that haven't been uploaded
      const local = getLocalSubmissions();
      const merged = [...submissions];
      local.forEach(locItem => {
        if (!merged.some(m => m.id === locItem.id)) {
          merged.push(locItem);
        }
      });
      
      // Sort by date/time (newest first)
      return merged.sort((a, b) => {
        const dateA = new Date(`${a.date.replace(/\//g, '-')} ${a.time.split(' ')[0]}`);
        const dateB = new Date(`${b.date.replace(/\//g, '-')} ${b.time.split(' ')[0]}`);
        return dateB.getTime() - dateA.getTime();
      });
    } catch (error) {
      // In case of insufficient permissions or errors, we log details and return local cache
      console.warn("Could not list from cloud, reverting to local data.");
      try {
        handleFirestoreError(error, OperationType.LIST, colPath);
      } catch (err) {
        // Suppress breaking exception for robust student experience
        return getLocalSubmissions();
      }
    }
  }
  return getLocalSubmissions();
}
