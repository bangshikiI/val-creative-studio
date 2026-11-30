# val-creative-studio[README.md](https://github.com/user-attachments/files/35599590/README.md)
# VAL. — Independent Creative Studio website

The website for **VAL.** by Valerie Nocete. It's built with plain HTML, CSS and JavaScript, so there's nothing to install or build. You upload the files and they work.

---

## What's in this folder

```
val-studio-website/
├── index.html              ← the website (all page text lives here)
├── robots.txt              ← lets search engines find the site
├── README.md               ← this guide
└── assets/
    ├── css/style.css       ← colours, fonts, layout, light/dark mode
    ├── js/main.js          ← portfolio list, services, tools, pricing, video player, form
    ├── images/
    │   ├── val.jpg         ← your About photo
    │   ├── og-image.jpg    ← the preview image shown when the link is shared
    │   └── favicon.svg     ← the small icon in the browser tab
    └── clips/
        ├── hero-1.mp4 / .jpg   ← motion graphics clip + still frame
        ├── hero-2.mp4 / .jpg   ← short-form clip + still frame
        └── hero-3.mp4 / .jpg   ← talking-head clip + still frame
```

Upload everything in the same structure. The site expects these exact folder and file names.

---

## 1. Preview it on your computer (optional)

**Easiest:** double-click `index.html` to open it in your browser. Nearly everything works this way.

**Closest to the real site:** YouTube videos sometimes refuse to play from a file on your computer. To test those, run a tiny local server:

- **Windows / Mac with Python installed:** open a terminal in this folder and run
  `python -m http.server 8000`
  Then visit **http://localhost:8000**
- **VS Code users:** install the "Live Server" extension, right-click `index.html`, then **Open with Live Server**.

---

## 2. Upload to GitHub

1. Sign in at **github.com**, click **+** (top right), then **New repository**.
2. Name it, for example `val-studio`. Set it to **Public** (GitHub Pages is free for public repositories). Click **Create repository**.
3. On the new page, click **uploading an existing file**.
4. Open this folder on your computer, select **everything inside it** (`index.html`, `robots.txt`, `README.md` and the `assets` folder), and drag it all into the GitHub page.
   - Drag the *contents*, not the outer folder, so `index.html` ends up at the top level of the repository.
5. Scroll down and click **Commit changes**.

To update the site later, upload the changed file the same way. GitHub replaces the old one.

---

## 3. Put it online with GitHub Pages (free)

1. In your repository, go to **Settings**, then **Pages** (left sidebar).
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Set **Branch** to **main** and the folder to **/ (root)**, then click **Save**.
4. Wait 1–2 minutes and refresh. A link appears, for example:
   **https://YOUR-USERNAME.github.io/val-studio/**

That's your live website.

### Then fix the sharing preview (one-time)

Open `index.html`, find the three places that say **`SITE_URL`**, and replace them with your live link (no slash at the end). For example:

```
SITE_URL/assets/images/og-image.jpg
→ https://your-username.github.io/val-studio/assets/images/og-image.jpg
```

This makes the VAL. preview card appear when someone shares your link on Messenger, LinkedIn, WhatsApp and so on. You can edit the file right on GitHub: click the file, then the ✏️ pencil icon, then **Commit changes**.

### Custom domain (optional)

If you buy a domain (for example `valstudio.co`), add it under **Settings, then Pages, then Custom domain**, and follow GitHub's DNS instructions. Then use that domain for `SITE_URL`.

---

## 4. The contact form: how it works

**Works now, with no setup:** when a visitor clicks **Send inquiry**, their email app opens with a message to **nocetevalerie01@gmail.com**, already filled in with their name, brand, services, package, workload and goals. They press send.

The limitation is that it depends on the visitor having an email app set up. Most people do on a phone, but fewer do on a work computer. Your email, WhatsApp and social links sit right beside the form as a backup.

**Optional upgrade: receive inquiries straight to your inbox** using a free form service such as **Formspree** (free plan: 50 submissions a month):

1. Sign up at formspree.io with your email and create a form. It gives you an address like `https://formspree.io/f/abcdwxyz`.
2. Send me that address and I'll switch the form over. It's a small change in `main.js`.

There are no passwords or API keys to store. The form address is safe to be public.

---

## 5. Editing content later

All in `assets/js/main.js`:

| What | Where to look |
|---|---|
| Portfolio videos (titles, categories, links) | the list starting `const work=[` |
| Services and what's included | `const svc=[` |
| Software list | `const sw=[` |
| How I Work steps | `const steps=[` |
| Prices and package details | `const plans=[` |

Each portfolio entry looks like this:

```js
['Video editing','Short-form edit 01','fmFkULFqat8',0],
//  category       title on the card   YouTube ID   0 = vertical, 1 = horizontal
```

The YouTube ID is the code at the end of the link (`youtube.com/shorts/`**`fmFkULFqat8`**). Thumbnails load from YouTube automatically.

Headlines, the About text, contact links and the Results numbers are in `index.html`.

To replace the opening clips, export new 5–8 second vertical MP4s with no sound and keep them under about 1 MB each. Give them the same file names (`hero-1.mp4` and so on) and upload them to `assets/clips/`.

---

## 6. Before you share the link: checklist

- [ ] **Portfolio titles:** the cards still use stand-in names ("Short-form edit 03"). Replace them with real titles, or send them to me.
- [ ] **Client permission:** confirm Jeya Spices and Indonesian Selera Corner are happy to be named with their numbers.
- [ ] **SITE_URL** replaced in `index.html` (step 3).
- [ ] Test on your phone: tap a video, switch light/dark mode, send yourself a test inquiry.

---

## Technical notes

- **Performance:** the opening clips are compressed to roughly 1.6 MB in total. They play muted, only while visible, and stay as still frames for visitors who've turned on reduced motion or data saver. Portfolio videos load only when clicked, using YouTube's privacy-enhanced (`youtube-nocookie`) player.
- **Accessibility:** keyboard navigation, visible focus states, labelled controls, and reduced-motion support.
- **SEO:** page title, description, social preview tags, and `robots.txt`.
- No external services, environment variables or credentials are needed.
