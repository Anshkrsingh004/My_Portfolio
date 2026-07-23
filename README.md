<div align="center">

# 🔬 AnshLabs

### Personal portfolio of **Ansh Kumar** — Full-Stack Developer & AI/ML Engineer

An immersive, neon-themed portfolio featuring a live **3D hero**, buttery smooth scrolling, and its **own built-in AI assistant** that answers questions about me.

<br/>

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://r3f.docs.pmnd.rs/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Groq](https://img.shields.io/badge/Groq-Llama_3.3-F55036?style=for-the-badge&logo=meta&logoColor=white)](https://groq.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

<br/>

**[🔗 Live Demo](https://your-portfolio.vercel.app)** &nbsp;·&nbsp; **[💼 LinkedIn](https://www.linkedin.com/in/ansh-kumar-b9446628b/)** &nbsp;·&nbsp; **[🧑‍💻 GitHub](https://github.com/Anshkrsingh004)** &nbsp;·&nbsp; **[✉️ Email](mailto:anshkrsingh004@gmail.com)**

_🚧 Update the Live Demo link above once you deploy to Vercel._

</div>

---

## ✨ Features

- 🎨 **Interactive 3D hero** — a mouse-reactive neon wireframe blob with a particle field and bloom glow, built with React Three Fiber. Automatically pauses when scrolled off-screen for smooth performance.
- 🤖 **Built-in AI assistant** — a floating chat widget that answers visitors' questions about my projects, skills, and experience. Powered by **Groq / Llama 3.3** via a secure serverless function, grounded strictly in my profile data, with a **zero-config local fallback** so it always works.
- 🗂️ **Filterable project showcase** — animated filtering across **AI/ML**, **Full-Stack**, and **Computer Vision**.
- 🌊 **Buttery-smooth scrolling** — Lenis momentum scroll with an active-section **scroll-spy** navbar.
- 📊 **Animated stat counters**, an experience/education **timeline**, and a **certificates** gallery.
- 📱 **Fully responsive** and **accessible** — honors `prefers-reduced-motion`.
- 🎯 **Single source of truth** — every piece of content lives in one file (`src/data/content.js`).
- 🌗 Premium **neon-on-dark** aesthetic with a cyan → violet gradient accent.

## 🛠️ Built With

| Area | Technologies |
|---|---|
| **Framework** | React 19 · Vite |
| **3D / WebGL** | Three.js · React Three Fiber · Drei · postprocessing (bloom) |
| **Animation** | Framer Motion · GSAP · Lenis |
| **Styling** | Tailwind CSS v4 |
| **AI Assistant** | Groq (Llama 3.3) · Vercel Serverless Functions |
| **Deployment** | Vercel |

## 📸 Preview

> _Add a screenshot of the live site (e.g. save it as `docs/preview.png`) and reference it here to make this README pop:_
>
> `![AnshLabs Portfolio](docs/preview.png)`

## 🚀 Getting Started

**Prerequisites:** [Node.js](https://nodejs.org/) 18+ and npm.

```bash
# 1. Clone the repo
git clone https://github.com/Anshkrsingh004/anshlabs-portfolio.git
cd anshlabs-portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open **http://localhost:5173** in your browser.

**Build for production:**

```bash
npm run build     # outputs to /dist
npm run preview   # preview the production build locally
```

## 🤖 AI Assistant Setup

The assistant works **out of the box** in a built-in local mode (keyword-based answers from the profile data). To enable smart, conversational **LLM** answers:

1. Grab a **free** API key at **[console.groq.com/keys](https://console.groq.com/keys)**.
2. Add it as an environment variable named `GROQ_API_KEY`:
   - **Production:** Vercel → Project → *Settings → Environment Variables* → add `GROQ_API_KEY`.
   - **Local (optional):** create a `.env` file (git-ignored) with `GROQ_API_KEY=your_key` and run `vercel dev`.

> 🔒 The key is used only server-side in `api/chat.js` and is **never exposed to the browser**. Never commit real keys — `.env.example` is only a template.

## 🌐 Deployment (Vercel)

1. Push this repo to GitHub.
2. Import it at **[vercel.com/new](https://vercel.com/new)** — Vercel auto-detects Vite.
3. Add the `GROQ_API_KEY` environment variable (for the AI assistant).
4. Click **Deploy**. Your site goes live at `https://<project>.vercel.app`. 🎉

## 🎨 Customization

Everything is data-driven — no design code to touch:

| To change… | Edit… |
|---|---|
| Name, bio, projects, skills, links, all content | `src/data/content.js` |
| Accent colors / theme | `src/index.css` → `--accent` and `--accent-2` |
| Logo wordmark | `brand` object in `src/data/content.js` |
| Résumé / photo / certificates | files in `public/` |

## 📂 Project Structure

```
AnshPortfolioFinal/
├── api/
│   └── chat.js              # Serverless AI-assistant endpoint (Groq)
├── public/                  # Static assets (photo, résumé, certificates, favicon)
├── src/
│   ├── components/          # UI sections + the 3D scene + assistant widget
│   │   ├── three/           # React Three Fiber hero scene
│   │   └── ui/              # Reusable UI (icons, reveal, counters…)
│   ├── data/
│   │   └── content.js       # 🎯 Single source of truth for all content
│   ├── hooks/               # Lenis smooth-scroll hook
│   ├── lib/
│   │   └── assistant.js     # Assistant knowledge + local fallback
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css            # Theme tokens + design system
├── index.html
└── vite.config.js
```

## 📬 Contact

**Ansh Kumar** — Full-Stack Developer & AI/ML Engineer · Open to work, available Pan-India

[![Email](https://img.shields.io/badge/Email-anshkrsingh004@gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:anshkrsingh004@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Ansh_Kumar-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ansh-kumar-b9446628b/)
[![GitHub](https://img.shields.io/badge/GitHub-Anshkrsingh004-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/Anshkrsingh004)
[![LeetCode](https://img.shields.io/badge/LeetCode-_anshkrsingh-FFA116?style=flat-square&logo=leetcode&logoColor=white)](https://leetcode.com/u/_anshkrsingh/)
[![Codeforces](https://img.shields.io/badge/Codeforces-anshkrsingh004-1F8ACB?style=flat-square&logo=codeforces&logoColor=white)](https://codeforces.com/profile/anshkrsingh004)

## 📄 License

Distributed under the **MIT License**. Feel free to use this project as inspiration for your own portfolio — a ⭐ is always appreciated!

<div align="center">
<br/>

_Built with ❤️, React & Three.js by Ansh Kumar_

</div>
