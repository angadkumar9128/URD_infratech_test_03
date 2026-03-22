import admin from "firebase-admin";
import { ENV } from "./env";

let initialized = false;

const initFirebaseAdmin = () => {
  if (initialized || admin.apps.length) {
    initialized = true;
    return;
  }

  if (ENV.FIREBASE_SERVICE_ACCOUNT_JSON) {
    const serviceAccount = JSON.parse(ENV.FIREBASE_SERVICE_ACCOUNT_JSON);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      projectId: serviceAccount.project_id || ENV.FIREBASE_PROJECT_ID || undefined,
    });
    initialized = true;
    return;
  }

  if (ENV.FIREBASE_PROJECT_ID) {
    admin.initializeApp({
      credential: admin.credential.applicationDefault(),
      projectId: ENV.FIREBASE_PROJECT_ID,
    });
    initialized = true;
    return;
  }

  throw new Error(
    "Firebase Admin not configured. Set FIREBASE_SERVICE_ACCOUNT_JSON or FIREBASE_PROJECT_ID with application default credentials.",
  );
};

export const getFirebaseAdminAuth = () => {
  initFirebaseAdmin();
  return admin.auth();
};
