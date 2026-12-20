# DOCMITRA MVP v1

**Your Document Dost — Every Document. One Solution.**

## Included
- Responsive mobile-first web app
- Hindi / Marathi language toggle
- 10 document categories
- Search across services
- Per-service checklist with tick boxes
- Basic rule-based assistant demo
- PWA manifest + service worker for installable/offline app shell

## Run locally
Open `index.html` in a browser. For PWA/service-worker testing, serve this folder over HTTPS or localhost, for example:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Publish the web app
Upload the complete folder to any static hosting provider that supports HTTPS. Test on Android Chrome and use **Add to Home Screen**.

## Android APK next step
This package is a web/PWA source project, not a signed APK. To create an Android APK, use Node.js + Capacitor + Android Studio:
1. Create a Capacitor project and copy these web assets into its `www` directory.
2. Add Android platform (`npx cap add android`).
3. Open Android project in Android Studio (`npx cap open android`).
4. Build a signed APK/AAB after setting app ID, app name, icon and signing key.

## Important limitations before public launch
- The assistant is a local demo, not connected to a live AI model/API.
- Checklists are general guidance, not official or exhaustive lists.
- No government portal integration, user accounts, document upload, payment, or application submission is implemented.
- Verify every service's current rules and official URLs before publishing. Never collect/store Aadhaar numbers, OTPs, passwords or sensitive customer documents in this MVP.
- Add privacy policy, terms, support contact, security review and official source links before collecting user data.

## Suggested launch checklist (21 December 2026)
- [ ] Verify Marathi/Hindi copy and all category guidance
- [ ] Add verified official government portal links
- [ ] Test mobile layout, search, checklist and assistant
- [ ] Publish over HTTPS and test install prompt
- [ ] Add privacy policy, terms and support details
- [ ] Prepare Android wrapper/build separately
