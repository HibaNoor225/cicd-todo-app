# University CI/CD Assignment — Team onboarding guide

**Send this document to all team members.**  
Everyone should complete every section on **their own laptop** before we continue to branches and pull requests.

---

## Document info

| Field | Value |
|--------|--------|
| **Team repository** | https://github.com/HibaNoor225/cicd-todo-app |
| **Clone URL** | `https://github.com/HibaNoor225/cicd-todo-app.git` |
| **Application** | Todo web app (Next.js + React) |
| **Repo admin** | Hiba (`HibaNoor225`) — contact for GitHub invites and access issues |
| **What this guide covers** | Install tools → use VS Code → clone team repo → run the app |

---

## 1. Introduction

### 1.1 What we are building (as a team)

We are not building the app from zero. We use an **existing open-source todo project**, put it in **our GitHub repository**, and then add:

- **Git collaboration** (branches, pull requests, merges)
- **Continuous Integration (CI)** — GitHub Actions runs tests and build on every PR
- **Continuous Deployment (CD)** — Vercel deploys `main` to a **shared website URL**

### 1.2 What you need to do **now**

1. Install **Git**, **Node.js (npm)**, and **VS Code** (if not already installed).
2. Accept the **GitHub collaborator invite** for `cicd-todo-app`.
3. **Clone** our team repo (not any other GitHub link).
4. Run **`npm install`**, **`npm run dev`**, **`npm test`**, and **`npm run build`** on your machine.
5. Reply in the team chat with your **GitHub username** and **“setup done”**.

### 1.3 What NOT to use

| Do not clone | Reason |
|--------------|--------|
| `yasminbraga/nextjs-todo` | Old upstream; we work only in **our** repo |
| `Website-Portfolio` / portfolio apps | Personal portfolio — we switched to a generic todo app |
| `basic-web-app-f24` | Old teaching demo — not used anymore |

**Only clone:** `https://github.com/HibaNoor225/cicd-todo-app.git`

---

## 2. Install required software

You need three things: **Git**, **Node.js** (includes **npm**), and **VS Code**.

### 2.1 Install Git

**Git** downloads and updates project files from GitHub.

1. Open https://git-scm.com/downloads  
2. Download for **Windows** or **macOS**.  
3. Run the installer (default options are fine).  
4. Open a **new** terminal and check:

```bash
git --version
```

**Expected:** Something like `git version 2.x.x`

---

### 2.2 Install Node.js and npm

**Node.js** runs JavaScript on your computer. **npm** installs the libraries the todo app needs.

1. Open https://nodejs.org  
2. Download the **LTS** version (recommended: **20.x** or **18.x**).  
3. Run the installer (include “npm” if asked on Windows).  
4. Open a **new** terminal and check:

```bash
node --version
npm --version
```

**Expected:** `v20.x.x` or `v18.x.x` and `10.x.x` (numbers may differ).

**Team rule:** Tell the group your `node --version`. All four members should use the **same major version** (all 20 or all 18) to avoid build issues.

---

### 2.3 Install Visual Studio Code (VS Code)

**VS Code** is the editor we use to view code and run terminal commands in one window.

| Name | Use for this project? |
|------|------------------------|
| **Visual Studio Code** | **Yes** — use this |
| **Visual Studio** (large Microsoft IDE) | **No** — not needed |

1. Open https://code.visualstudio.com  
2. Download and install for your operating system.  
3. Open VS Code.

**Optional helpful extensions** (View → Extensions):

- **ESLint** — highlights code style issues  
- **GitLens** or built-in **Source Control** — see Git changes  

Extensions are optional; the app runs without them.

---

### 2.4 Install GitHub CLI (recommended for push/pull login)

GitHub no longer accepts your **account password** in the terminal. The **GitHub CLI** (`gh`) is the easiest way to sign in.

**macOS (if you use Homebrew):**

```bash
brew install gh
```

**Windows:** See https://github.com/cli/cli#installation (or install “GitHub CLI” from the installer).

Sign in:

```bash
gh auth login
```

Choose:

1. **GitHub.com**  
2. **HTTPS**  
3. **Login with a web browser**  
4. Follow the browser steps and paste the code if asked  

Verify:

```bash
gh auth status
```

**Expected:** `Logged in to github.com as YOUR_USERNAME`

---

## 3. Get access to the team GitHub repository

### 3.1 Create a GitHub account (if needed)

1. Go to https://github.com/signup  
2. Remember your **username** (e.g. `student123`) — Hiba needs it for the invite.

### 3.2 Accept the collaborator invitation

1. Hiba adds you under **Settings → Collaborators** on `cicd-todo-app`.  
2. Check your **email** or https://github.com/notifications  
3. Click **Accept** on the invitation.

### 3.3 Verify you can see the repository

Open in browser:

**https://github.com/HibaNoor225/cicd-todo-app**

You should see folders like `src`, file `package.json`, and branch **`main`**.

If you see **404**, you are not logged in or the invite was not accepted — message Hiba with your **GitHub username**.

---

## 4. Clone the project from GitHub (“pull” the code once)

**Clone** means copy the entire repository from GitHub to your laptop the first time.  
Later you will use **`git pull`** to download new changes.

### 4.1 Choose a folder location

We use the **Documents** folder. You can use another folder if your team agrees.

### 4.2 Clone commands

**macOS / Linux — open Terminal or VS Code terminal:**

```bash
cd ~/Documents
git clone https://github.com/HibaNoor225/cicd-todo-app.git
cd cicd-todo-app
```

**Windows — open PowerShell or VS Code terminal:**

```powershell
cd $HOME\Documents
git clone https://github.com/HibaNoor225/cicd-todo-app.git
cd cicd-todo-app
```

**Expected output:** `Cloning into 'cicd-todo-app'...` and no `fatal` error.

### 4.3 Verify the remote is correct

```bash
git remote -v
```

**Expected:**

```text
origin  https://github.com/HibaNoor225/cicd-todo-app.git (fetch)
origin  https://github.com/HibaNoor225/cicd-todo-app.git (push)
```

### 4.4 Open the project in VS Code

```bash
code .
```

(Run this **inside** the `cicd-todo-app` folder.)

Or: **File → Open Folder** → select `cicd-todo-app`.

### 4.5 Open the integrated terminal in VS Code

Menu: **Terminal → New Terminal**

The terminal should show a path ending in `cicd-todo-app`.

Check that `package.json` exists:

**macOS / Linux:**

```bash
ls package.json
```

**Windows:**

```powershell
dir package.json
```

---

## 5. Install project dependencies (`npm install`)

All libraries the todo app needs are listed in `package.json`. **npm install** downloads them into `node_modules`.

**Where to run:** VS Code terminal, folder `cicd-todo-app` (same level as `package.json`).

```bash
npm install
```

**This may take 1–5 minutes.**

**Expected:** Finishes without `npm ERR!`

**You may see:**

- `npm audit` vulnerability messages → **ignore for the assignment**; do **not** run `npm audit fix --force` unless the team decides later.  
- `install-scripts` warnings → usually safe to ignore if install completes.

**Verify:**

```bash
ls node_modules
```

(or `dir node_modules` on Windows — folder should exist and be large.)

**If you see `ENOENT package.json`:** You are in the wrong folder. `cd` into `cicd-todo-app` and try again.

---

## 6. Run the application locally

### 6.1 Development mode

```bash
npm run dev
```

**Expected:** Message that the server is ready, often at **http://localhost:3000**

1. Open a browser.  
2. Go to **http://localhost:3000**  
3. You should see the **Todo** application (add tasks, complete, delete, theme toggle).

**Reference look (not our deploy URL yet):** https://nextjs-todo-nine-omega.vercel.app/

**Stop the server:** Click the terminal, press **Ctrl + C**.

**Port already in use:**

```bash
npm run dev -- -p 3001
```

Then open **http://localhost:3001**

---

### 6.2 Run automated tests

```bash
npm test
```

**Expected:** Jest runs and exits. You might see **7 tests passed, 2 failed** — this is a known issue in the original project. We will fix it in a later milestone. For now, confirm tests **run** without install errors.

---

### 6.3 Production build

Proves the app can be built the same way CI will build it later.

```bash
npm run build
```

**Expected:** Build completes; you see Next.js output for route `/` without a long red error.

**Optional — run production server locally:**

```bash
npm run start
```

Open **http://localhost:3000**, then **Ctrl + C** to stop.

---

## 7. How to get updates later (`git pull`)

When teammates merge changes to `main`, you download them with:

```bash
cd ~/Documents/cicd-todo-app
git checkout main
git pull origin main
npm install
```

Run `npm install` after `pull` if `package.json` changed.

We will practice this more in **Milestone 4** (branches and pull requests).

---

## 8. Report completion to the team

When finished, send a message like this in the team chat:

```text
Setup complete
Name: [Your name]
GitHub username: [your-github-username]
Node version: [output of node --version]
npm run dev: OK
npm run build: OK
```

### Team progress table (fill in together)

| # | Name | GitHub username | Invite accepted | Cloned repo | npm install | npm run dev | npm run build | Node version |
|---|------|-----------------|-----------------|-------------|-------------|-------------|---------------|--------------|
| 1 | Hiba | HibaNoor225 | ✅ | ✅ | ✅ | ✅ | ✅ | |
| 2 | | | ☐ | ☐ | ☐ | ☐ | ☐ | |
| 3 | | | ☐ | ☐ | ☐ | ☐ | ☐ | |
| 4 | | | ☐ | ☐ | ☐ | ☐ | ☐ | |

**We continue the assignment when all four rows are complete.**

---

## 9. Troubleshooting

| Problem | Solution |
|---------|----------|
| `Repository not found` | Accept GitHub invite; log into the correct GitHub account in browser |
| `Permission denied` / authentication failed on git | Run `gh auth login` (see section 2.4) |
| `git: command not found` | Install Git (section 2.1), open a **new** terminal |
| `npm: command not found` | Install Node.js LTS (section 2.2), open a **new** terminal |
| `ENOENT package.json` | `cd` into `cicd-todo-app` before npm commands |
| Blank page or connection refused | Ensure `npm run dev` is still running; check correct port (3000 or 3001) |
| Build fails after pull | Run `npm install` again; match Node version with teammates |

**If still stuck:** Copy the **full terminal output** (command + error) and send it to the team / Hiba.

---

## 10. What happens next (not part of this document)

| Milestone | Topic |
|-----------|--------|
| 4 | Each person works on their own **branch**, **pull request**, merge to `main` |
| 5 | Fix remaining **tests** |
| 6 | **GitHub Actions** CI workflow |
| 7 | **Vercel** deployment — one shared team URL |
| 8 | Full team workflow test |
| 9 | Documentation and presentation |

---

## Quick checklist (copy for yourself)

```
[ ] Git installed (git --version)
[ ] Node.js LTS installed (node --version, npm --version)
[ ] VS Code installed
[ ] gh auth login completed (gh auth status)
[ ] GitHub invite to cicd-todo-app accepted
[ ] git clone https://github.com/HibaNoor225/cicd-todo-app.git
[ ] git remote -v shows HibaNoor225/cicd-todo-app
[ ] Opened folder in VS Code
[ ] npm install
[ ] npm run dev — browser shows todo app
[ ] npm test — runs
[ ] npm run build — succeeds
[ ] Sent GitHub username + "setup done" to team chat
```

---

*End of onboarding guide.*