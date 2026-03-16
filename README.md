# Vanamala Nagarjuna — Portfolio

**Aspiring Software Engineer | Java | DSA | SQL | Backend Development**

A professional, fully responsive React portfolio with animated particle background, typewriter effect, skill bars, project cards, add-project modal, add-experience modal, and contact form.

---

## ⚡ STEP-BY-STEP: Run on VS Code

### STEP 1 — Install Node.js
1. Go to https://nodejs.org
2. Download the **LTS version** (e.g. 20.x)
3. Run the installer → click Next → Finish
4. Open **Command Prompt** and verify:
   ```
   node -v
   npm -v
   ```
   Both should print version numbers ✅

---

### STEP 2 — Extract the ZIP
1. Right-click `portfolio.zip` → **Extract All**
2. Choose a folder like `C:\Users\YourName\Documents\portfolio`

---

### STEP 3 — Open in VS Code
1. Open **VS Code**
2. Go to **File → Open Folder**
3. Select the `portfolio` folder
4. You will see all files in the Explorer panel on the left

---

### STEP 4 — Open Terminal in VS Code
- Press **Ctrl + `** (backtick) to open the terminal
- OR go to **Terminal → New Terminal**

---

### STEP 5 — Install Dependencies
In the terminal, type:
```bash
npm install
```
Wait for it to finish (1-2 minutes). You will see a `node_modules` folder appear.

---

### STEP 6 — Start the Dev Server
```bash
npm start
```
Your browser will automatically open at **http://localhost:3000** 🎉

---

## 🚀 DEPLOY — Free Hosting on Vercel (Recommended)

### Option A: Vercel (Easiest — 2 minutes)

**STEP 1** — Push your code to GitHub:
1. Go to https://github.com → New repository → name it `portfolio`
2. In VS Code terminal:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/Vanama-Nagarjuna/portfolio.git
   git push -u origin main
   ```

**STEP 2** — Deploy on Vercel:
1. Go to https://vercel.com → Sign up with GitHub
2. Click **New Project** → Import your `portfolio` repo
3. Leave all settings as default → Click **Deploy**
4. In ~60 seconds your site is live at `https://portfolio-xxx.vercel.app` 🎉
5. Go to **Settings → Domains** to set a custom name like `vanamalanagarjuna.vercel.app`

---

### Option B: Netlify (Also Free)

**STEP 1** — Build the project:
```bash
npm run build
```
A `build/` folder is created.

**STEP 2** — Deploy:
1. Go to https://netlify.com → Sign up
2. Drag and drop the `build/` folder onto the Netlify dashboard
3. Your site is live instantly! 🎉

---

### Option C: GitHub Pages (Free)

**STEP 1** — Add homepage to package.json:
```json
"homepage": "https://Vanama-Nagarjuna.github.io/portfolio"
```

**STEP 2** — Install gh-pages (already in package.json):
```bash
npm install
npm run deploy
```

**STEP 3** — Go to your repo Settings → Pages → set branch to `gh-pages`

Your site will be at: `https://vanama-nagarjuna.github.io/portfolio`

---

## 📁 Project Structure

```
portfolio/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx            ← Root component
│   ├── App.css            ← Global styles & CSS variables
│   ├── index.js           ← Entry point
│   └── components/
│       ├── Loader.jsx/css     ← Loading screen
│       ├── Navbar.jsx/css     ← Sticky responsive navbar
│       ├── Hero.jsx/css       ← Hero with canvas particles + typewriter
│       ├── About.jsx/css      ← Strong about section, no photo
│       ├── Skills.jsx/css     ← Animated skill bars
│       ├── Projects.jsx/css   ← Featured + small cards + Add modal
│       ├── Experience.jsx/css ← Timeline + Add modal
│       ├── Contact.jsx/css    ← Contact form + info cards
│       └── Footer.jsx/css     ← Full footer
└── package.json
```

---

## ✏️ How to Update Your Info

| What to change | File | What to edit |
|---|---|---|
| Name / bio | `Hero.jsx` | `hero-name`, `hero-bio` text |
| About details | `About.jsx` | `HIGHLIGHTS` array, `about-para` text |
| Skills & % | `Skills.jsx` | `SKILLS` array |
| Projects | `Projects.jsx` | `INITIAL` array, or click "Add Project" on the site |
| Experience | `Experience.jsx` | Click "Add Experience" on the site |
| Contact info | `Contact.jsx` | `CONTACTS` array |
| Colors | `App.css` | `:root` CSS variables |

---

Built with React · Crafted for Vanamala Nagarjuna
