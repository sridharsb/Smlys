/**
 * Initialize Firebase when config is enabled (free Spark plan).
 * Enquiries are written under /enquiries by enquiries.js
 */
(function () {
  var cfg = window.SMYLS_FIREBASE_CONFIG;
  if (!cfg || !cfg.enabled) {
    return;
  }
  if (typeof firebase === 'undefined') {
    console.warn('Firebase SDK not loaded');
    return;
  }
  try {
    if (!firebase.apps.length) {
      firebase.initializeApp({
        apiKey: cfg.apiKey,
        authDomain: cfg.authDomain,
        databaseURL: cfg.databaseURL,
        projectId: cfg.projectId,
        storageBucket: cfg.storageBucket,
        messagingSenderId: cfg.messagingSenderId,
        appId: cfg.appId
      });
    }
  } catch (e) {
    console.warn('Firebase init failed', e);
  }
})();
