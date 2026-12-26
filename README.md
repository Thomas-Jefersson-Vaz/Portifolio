# 🖥️ Thomas Jefersson Vaz — Portfolio

Personal portfolio website built with **React + Vite**, featuring a diagram of the real homelab with live status, and bilingual support (PT-BR / EN).

**Live:** [thomasjeferssonvaz.dev.br](https://thomasjeferssonvaz.dev.br)

**Live:** [mikrolabs.dev](https://mikrolabs.dev)

---

## ✨ Features

- **Bilingual** — PT-BR / EN toggle with full translation support
- **Homelab diagram** — Cloudflare, home server and Oracle VPS; the VPS lights up while Authentik (`auth.mikrolabs.dev`) answers, home while it answers a ping from the VPS
- **Stack** — tools grouped by role
- **Projects** — 7 self-hosted projects with tags and external links
- **Skills section** — HomeLab & Oracle VPS specs + networking tools
- **Contact section** — direct email CTA + LinkedIn
- **Smooth scroll** — inertial scrolling via [Lenis](https://lenis.darkroom.engineering/)
- **Dockerized** — ready to self-host with a single command

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 7 |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion 12 |
| Smooth Scroll | Lenis |
| Icons | Lucide React |
| Deployment | Docker + Docker Compose |

---

## 🚀 Running Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## 🐳 Deploy with Docker

```bash
docker compose up -d
```

The site is served as a static build via Nginx on port **80**.

Set `HOME_PING_HOST` to an address the container can ping to enable the home status light. Only `up` or `down` is published.

---

## 📁 Project Structure

```
src/
├── App.jsx          — All components (Hero, Skills, Projects, Contact, Footer)
├── translations.js  — All content in PT-BR and EN
├── index.css        — Global styles & Tailwind theme
└── lib/
    └── cn.js        — clsx + tailwind-merge helper
public/
├── ico.svg          — Favicon
└── og-image.png     — Open Graph social preview image
```

---

## ✏️ Customizing Content

All text, projects, and skills live in **`src/translations.js`** — edit that file to update any content without touching the component logic.

To add a new project:
```js
{
  title: "My Project",
  href: "https://github.com/...", // optional — makes the row clickable
  desc: "Short description.",
  tags: ["Tag1", "Tag2"]
}
```

---

## 📄 License

MIT — feel free to fork and adapt for your own portfolio.
