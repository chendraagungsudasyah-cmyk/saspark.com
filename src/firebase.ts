import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  getFirestore,
  initializeFirestore,
  type Firestore,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

function createFirestoreInstance(): Firestore {
  try {
    return initializeFirestore(
      app,
      {
        experimentalForceLongPolling: true,
        experimentalLongPollingOptions: {
          timeoutSeconds: 15,
        },
      },
      firebaseConfig.firestoreDatabaseId,
    );
  } catch {
    return getFirestore(app, firebaseConfig.firestoreDatabaseId);
  }
}

export const db = createFirestoreInstance();
export const auth = getAuth(app);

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

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export interface DemoRequestCreatePayload {
  fullName: string;
  company: string;
  contact: string;
  slotInfo: string;
  message: string;
  referenceCode: string;
  status: 'new';
  source: 'contact_form' | 'roi_calculator';
}

function validateFirebaseConfig(): void {
  const hasProject =
    typeof firebaseConfig.projectId === 'string' &&
    firebaseConfig.projectId.trim().length > 0 &&
    firebaseConfig.projectId !== 'remixed-project-id';
  const hasDatabase =
    typeof firebaseConfig.firestoreDatabaseId === 'string' &&
    firebaseConfig.firestoreDatabaseId.trim().length > 0;
  const hasApiKey =
    typeof firebaseConfig.apiKey === 'string' &&
    firebaseConfig.apiKey.trim().length > 0;

  if (!hasProject || !hasDatabase || !hasApiKey) {
    console.error('Please check your Firebase configuration.');
  }
}

/**
 * Writes a new demo_requests document via Firestore REST commit API with a
 * server-assigned REQUEST_TIME timestamp so public lead submissions succeed
 * reliably even behind proxies or networks that block/stall WebChannel streams.
 * All writes are still strictly enforced by firestore.rules.
 */
export async function saveDemoRequest(
  requestId: string,
  payload: DemoRequestCreatePayload,
): Promise<void> {
  const projectId = firebaseConfig.projectId;
  const databaseId = firebaseConfig.firestoreDatabaseId;
  const apiKey = firebaseConfig.apiKey;
  const docName = `projects/${projectId}/databases/${databaseId}/documents/demo_requests/${requestId}`;
  const endpoint = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    projectId,
  )}/databases/${encodeURIComponent(databaseId)}/documents:commit?key=${encodeURIComponent(
    apiKey,
  )}`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (auth.currentUser) {
    const idToken = await auth.currentUser.getIdToken();
    headers.Authorization = `Bearer ${idToken}`;
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        writes: [
          {
            update: {
              name: docName,
              fields: {
                fullName: { stringValue: payload.fullName },
                company: { stringValue: payload.company },
                contact: { stringValue: payload.contact },
                slotInfo: { stringValue: payload.slotInfo },
                message: { stringValue: payload.message },
                referenceCode: { stringValue: payload.referenceCode },
                status: { stringValue: payload.status },
                source: { stringValue: payload.source },
              },
            },
            updateTransforms: [
              {
                fieldPath: 'createdAt',
                setToServerValue: 'REQUEST_TIME',
              },
            ],
            currentDocument: {
              exists: false,
            },
          },
        ],
      }),
    });

    if (!response.ok) {
      let detail = `HTTP ${response.status}`;
      try {
        const json = (await response.json()) as {
          error?: { message?: string; status?: string };
        };
        if (json.error?.message) {
          detail = `${json.error.status ?? response.status}: ${json.error.message}`;
        }
      } catch {
        // Ignore body parse errors and throw HTTP status detail
      }
      throw new Error(detail);
    }
  } finally {
    window.clearTimeout(timeout);
  }
}

validateFirebaseConfig();
