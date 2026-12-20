# DOCMITRA — Zero Budget Launch Guide

## What this version is
A static, mobile-friendly website. It runs without a paid API, paid database, paid domain, or paid hosting. The built-in assistant is a basic local demo, not a live generative-AI service.

## Publish for free with GitHub Pages
1. Create/sign in to a GitHub account.
2. Create a **public** repository named `docmitra`.
3. Upload all files from this folder (keep `index.html` in the repository root).
4. Open repository **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. Your free address will look like `https://YOUR-USERNAME.github.io/docmitra/`.
7. Open the link on a phone and test search, language switch, category checklists and assistant.

GitHub Pages availability and account limits are controlled by GitHub and may change. No paid domain is required.

## Alternative free publishing
Netlify offers a free tier and can publish a static site by uploading the folder through its dashboard. Free-tier terms and limits may change. Do not enter payment details or upgrade for this launch.

## Install on a phone
Once the site is published over HTTPS, open it in Android Chrome → browser menu → **Add to Home screen** (or **Install app**, if shown). This creates an app-like shortcut/PWA. It is not yet a Play Store APK.

## Important limits and safety
- No paid API is used. The assistant currently matches common keywords and returns prewritten general guidance; it is not ChatGPT-like AI.
- No account system, customer document upload, cloud storage, payment, or government application submission is included.
- Never ask users to send Aadhaar OTPs, passwords, full bank details, or sensitive documents through this demo.
- Document lists are indicative only. Verify the latest requirements on the relevant official government portal before advising customers.
- Before public launch, add verified official links, a privacy policy, terms, support details, and test all pages on mobile.

## Android APK later
The PWA can be wrapped later with free development tools such as Capacitor and Android Studio. Building and signing an APK requires a computer and Android SDK; Play Store distribution may involve a developer registration fee. For now, launch the free website first.
