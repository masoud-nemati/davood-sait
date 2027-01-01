
import "server-only";

import {
  cert,
  getApp,
  getApps,
  initializeApp,
} from "firebase-admin/app";

import { getAuth } from "firebase-admin/auth";

const encodedCredentials =
  process.env.FIREBASE_SERVICE_ACCOUNT_BASE64;

if (!encodedCredentials) {
  throw new Error(
    "FIREBASE_SERVICE_ACCOUNT_BASE64 is not configured"
  );
}

const serviceAccount = JSON.parse(
  Buffer.from(encodedCredentials, "base64").toString("utf8")
);

export const serviceAccountCredentials = {
  projectId: serviceAccount.project_id,
  clientEmail: serviceAccount.client_email,
  privateKey: serviceAccount.private_key,
};

const adminApp =
  getApps().length > 0
    ? getApp()
    : initializeApp({
        credential: cert(serviceAccountCredentials),
      });

export const adminAuth = getAuth(adminApp);
