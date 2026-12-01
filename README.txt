FREE HOSTING SETUP (about 10 minutes, no coding)

1. Create a free account at github.com and make a new PUBLIC repository (e.g. "mock-tests").
2. Upload everything from this folder: index.html, admin.html, and the "data" folder.
3. Repo > Settings > Pages > Source: "Deploy from a branch" > main > / (root) > Save.
   Your quiz is live at https://YOUR-USERNAME.github.io/mock-tests/
   Admin panel:          https://YOUR-USERNAME.github.io/mock-tests/admin.html
   (Alternative: drag the folder onto netlify.com/drop or Cloudflare Pages — also free.)
4. For one-click saving from the admin: GitHub > Settings > Developer settings >
   Fine-grained tokens > new token, only this repo, permission "Contents: Read and write".
   Paste it in Admin > Publish. Without a token you can still "Download 3 files" and upload them.

FIRST USE
- Open admin.html > Settings: set topic, time (minutes), marks per correct answer, negative marks.
- Questions tab: + Add (one by one) or Import (paste a JSON list). Then Publish.

WHAT YOU CAN EDIT (admin.html)
- Questions: add / edit / delete / search / import (append or replace all)
- Settings: topic, time limit, negative marking, site name, tagline, tab title
- Theme: colours with live preview
Anything deeper (layout, new features) lives in index.html — ask Claude to change it.
