# 🌿 Saynity — Your Workplace Communication Copilot

Saynity is a specialized, context-aware workplace communication copilot built for modern teams. It is designed strictly for high-stakes corporate communication, helping developers, QA engineers, managers, and data analysts navigate office politics and eliminate communication anxiety.

### 🌟 Key Highlights

* ⚡ **1-Click Scenario Presets:** Get instant response drafts for 8+ high-frequency professional situations (e.g. salary delay, deadline extension, leave requests) with zero manual prompting.
* 💬 **Slack & Gmail Tailored Outputs:** Dual-channel optimizations produce punchy, informal messages for Slack/Teams or formal, subject-headed drafts for Gmail.
* 🧠 **Custom Context Integration:** Seamlessly feed additional context (dates, blockers, or specific reasons) to get much more meaningful, personalized, and situation-aware replies.
* 🌿 **Instant Tone Swapping:** Instantly toggle and compare Polite 🌿, Balanced ⚖️, and Firm ⚡ tones side-by-side.

Unlike general-purpose chatbots that generate long essays, Saynity crafts instant, professional, ready-to-send drafts suited perfectly for your target channel.

---

## 📸 Product Screenshots

### 1. Interactive Application Workspace
![Saynity Workspace](public/screenshots/dashboard.png)

### 2. Tone comparison side-by-side (Polite / Balanced / Firm)
![Tone Swaps and Comparison Cards](public/screenshots/tone-selection.png)

---

## ⚖️ Why Saynity over ChatGPT?

Generic chatbots like ChatGPT are great for general reasoning but fail to match corporate tact and speed out-of-the-box. Saynity provides specialized benefits:

| Feature / Dynamic | 🌿 Saynity (Workplace Copilot) | 🤖 ChatGPT & General AI Chatbots |
| :--- | :--- | :--- |
| **Designed For** | **Strictly Professional** — Tailored for office boundaries, HR rules, and IT workplaces. | **General Purpose** — Generates recipes, essays, and stories. Lacks office tact. |
| **Speed & Ease** | **1-Click Presets** — Select a pre-built template situation and generate immediately. Zero prompt writing. | **Manual Prompting** — Requires writing long instructions to define context and audience. |
| **Format Support** | **Slack + Email Dual Output** — Creates punchy Slack/Teams chat alongside detailed Email drafts. | **Wall of Text** — Outputs generic markdown text blocks that you must crop yourself. |
| **Tone Control** | **Instant Tone Swaps** — Effortlessly switch between Polite 🌿, Balanced ⚖️, and Firm ⚡ modes. | **Trial & Error** — Requires iterative prompt modifications like "make it direct but not rude". |
| **Strategic Guidance** | **Timing & Context Pro-tips** — Gives tactical advice on *when* and *how* to send (e.g. "Send Tue morning"). | **Drafting Only** — Generates text without understanding organizational dynamics. |

---

## 🚀 Key Features

* **Situation-Based Presets:** 8+ pre-built high-frequency scenarios (Salary Delay, Deadline Extension, Leave Requests, Project Escalations, and Manager Conflicts).
* **Dual Output Layout:** Automatically delivers optimized responses for Slack/Teams and formatted Email subjects and bodies.
* **Smart Tone Selector:** Allows you to pick the right temperature (Polite, Balanced, or Firm) instantly.
* **Quick Edits Panel:** Polish drafts with 1-click controls: **Make shorter**, **Make softer**, **Make direct**, or **Cycle variants**.
* **Premium paywall gates:** Includes lock gates and hover tooltips for premium context input and side-by-side tone comparisons.
* **Database & Analytics Logging:** Track monthly generation activity, top situations, top tones, and platform usage metrics.

---

## 🛠️ Tech Stack & Architecture

* **Framework:** Next.js 16 (App Router, Turbopack)
* **Language:** TypeScript
* **Styling:** Vanilla CSS + Tailwind CSS v4 (Emerald Zenith Theme)
* **Backend Database:** Supabase PostgreSQL client integration
* **AI Model:** Google Gemini Flash SDK (structured JSON inference)

---

## ⚙️ How to Get Started Locally

### 1. Set Up Environment Variables
Duplicate `.env.local.example` to `.env.local` and configure your credentials:
```bash
cp .env.local.example .env.local
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.
