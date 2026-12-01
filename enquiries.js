/**
 * Save booking enquiries online (Formspree free inbox + optional Firebase).
 * Formspree form: https://formspree.io/f/xbjpwkky
 */
(function () {
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xbjpwkky';
  const WHATSAPP_NUMBER = '919445704867'; // Balaji

  function getFirebaseDb() {
    try {
      if (window.firebase && firebase.apps && firebase.apps.length) {
        return firebase.database();
      }
    } catch (e) { /* ignore */ }
    return null;
  }

  async function saveEnquiry(payload) {
    const record = {
      ...payload,
      source: payload.source || 'BookNow',
      createdAt: new Date().toISOString(),
      userAgent: navigator.userAgent
    };

    const results = { formspree: false, firebase: false };

    // Primary free online store: Formspree dashboard
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(record)
      });
      results.formspree = res.ok;
    } catch (e) {
      console.warn('Formspree save failed', e);
    }

    // Secondary free online store: Firebase Realtime Database (if configured)
    try {
      const db = getFirebaseDb();
      if (db) {
        await db.ref('enquiries').push(record);
        results.firebase = true;
      }
    } catch (e) {
      console.warn('Firebase save failed', e);
    }

    return results;
  }

  function whatsappEnquireUrl(prefill) {
    const text = encodeURIComponent(
      prefill ||
        'Namaste, I would like to enquire / book a yathra with Sri Mahalakshmi Yathra Service.'
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  }

  window.SMYLS_ENQUIRIES = {
    saveEnquiry,
    whatsappEnquireUrl,
    WHATSAPP_NUMBER
  };

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('booking-form');
    if (!form) return;

    const statusEl = document.getElementById('enquiry-status');
    const submitBtn = form.querySelector('[type="submit"]');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const data = {
        Program: form.elements['Program']?.value?.trim() || '',
        Name: form.elements['Name']?.value?.trim() || '',
        'Pilgrims Count': form.elements['Pilgrims Count']?.value?.trim() || '',
        Address: form.elements['Address']?.value?.trim() || '',
        Phone: form.elements['Phone']?.value?.trim() || '',
        Email: form.elements['Email']?.value?.trim() || '',
        Message: form.elements['Message']?.value?.trim() || '',
        Payment: form.elements['Payment']?.value?.trim() || ''
      };

      if (!data.Name || !data.Phone || !data.Program) {
        if (statusEl) {
          statusEl.textContent = 'Please select a Program and enter Name and Phone.';
          statusEl.className = 'enquiry-status error';
        }
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }
      if (statusEl) {
        statusEl.textContent = 'Saving your enquiry...';
        statusEl.className = 'enquiry-status';
      }

      const results = await saveEnquiry(data);
      const ok = results.formspree || results.firebase;

      if (ok) {
        if (statusEl) {
          statusEl.textContent =
            'Enquiry saved. We will contact you soon. You can also WhatsApp us below.';
          statusEl.className = 'enquiry-status success';
        }
        form.reset();
      } else if (statusEl) {
        statusEl.innerHTML =
          'Could not save online right now. Please WhatsApp us at ' +
          '<a href="' +
          whatsappEnquireUrl() +
          '" target="_blank" rel="noopener">+91 9445704867</a>.';
        statusEl.className = 'enquiry-status error';
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send';
      }
    });
  });
})();
