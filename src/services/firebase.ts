import { initializeApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

// Placeholder config used for prototype or if deployment fails
const placeholderConfig = {
  apiKey: "mock-api-key",
  authDomain: "mock-auth-domain-kisaan",
  projectId: "mock-project-id-kisaan",
  storageBucket: "mock-storage-bucket",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

let firebaseConfig: any = placeholderConfig;

// Use try-catch or explicit check if we can load the real config
// In this environment, we usually check for the file existence via the build system, 
// but for runtime we can just try to import.
try {
  // We use a manual declaration here because the file might not exist yet
  // @ts-ignore
  import('../../firebase-applet-config.json').then(config => {
    // This is just to demonstrate how it WOULD load if it existed
    console.log("Found real Firebase config");
  }).catch(() => {});
} catch (e) {}

const app: FirebaseApp = initializeApp(firebaseConfig);
export const auth: Auth = getAuth(app);
export const db: Firestore = getFirestore(app);

// Helper to check if we are using real Firebase or mock
export const isUsingMock = firebaseConfig.apiKey === "mock-api-key";

/**
 * Validates connection to Firestore
 */
export async function testFirebaseConnection() {
  const { doc, getDocFromServer } = await import('firebase/firestore');
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration.");
    }
    return false;
  }
}
