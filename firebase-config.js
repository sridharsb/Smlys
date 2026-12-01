/**
 * Optional free Firebase Realtime Database (Spark plan).
 * 1) Create a project at https://console.firebase.google.com
 * 2) Enable Realtime Database (start in test mode, then lock rules)
 * 3) Paste your web app config below and set enabled: true
 *
 * Suggested rules (Console → Realtime Database → Rules):
 * {
 *   "rules": {
 *     "enquiries": {
 *       ".read": false,
 *       ".write": true
 *     }
 *   }
 * }
 */
window.SMYLS_FIREBASE_CONFIG = {
  enabled: false,
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT.firebaseapp.com',
  databaseURL: 'https://YOUR_PROJECT-default-rtdb.firebaseio.com',
  projectId: 'YOUR_PROJECT',
  storageBucket: 'YOUR_PROJECT.appspot.com',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID'
};
