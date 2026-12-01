# Sri Mahalakshmi Yathra Service Website

Static site for Sri Mahalakshmi Yathra Service (SMLYS) — pilgrimage tours from Chepauk, Chennai since 1967.

Live: [mahalakshmiyathra.com](https://mahalakshmiyathra.com)

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Home — hero, next 3 yathras, achievements, services, testimonials, FAQ, gallery preview, map |
| `programs.html` | Full program cards + bilingual PDFs |
| `BookNow.html` | Booking form (program dropdown) + WhatsApp |
| `gallery.html` | Photo slideshow |
| `aboutUs.html` | Background, destinations, office map |
| `enquiries-admin.html` | How to view Formspree / Firebase enquiries (`noindex`) |

## Key scripts

- `programs-data.js` — shared upcoming trips (home + Book Now)
- `home.js` — renders next yathras on the home page
- `enquiries.js` — saves Book Now to Formspree (+ optional Firebase)
- `modern-features.js` — WhatsApp FAB, animations, mobile menu
- `firebase-config.js` — optional free Firebase Realtime Database

## Local preview

```bash
cd Smlys
python -m http.server 8000
```

Open `http://localhost:8000`

## Contacts (keep in sync with Google Business Profile)

- WhatsApp Book / Enquire: **+91 9445704867**
- GPay: **9444406957**
- GSTIN: **33AREPJ0855H1Z1**
- Bank: City Union Bank · A/C **510909010034838** · IFSC **CIUB0000038**
- Enquiries inbox: [Formspree](https://formspree.io/forms) form `xbjpwkky`

## Notes

- Do not push until you have reviewed locally (per your request).
- After editing trips, update both `programs.html` and `programs-data.js`.
