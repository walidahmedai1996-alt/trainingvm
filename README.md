# TrainingVM

Source copy of the live site https://trainingvm.pages.dev (V.M عرض الملابس — إعداد وتقديم وليد أحمد).

- `index.html` + `assets/b0.js`..`b10.js`: the app (lessons, video/audio, pronunciation embedded).
- `binaries/*.b64`: binary files (VM-App.apk, og-image.jpg, icon, fonts) stored base64 because the upload path is text-only. `binaries/manifest.json` holds their exact SHA-256 hashes.
- `node build.mjs` reconstructs the exact site into `dist/`.

Production publishing stays on Cloudflare Pages direct upload until a git-connected
deploy is proven not to change the live URL.
