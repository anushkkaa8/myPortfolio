# 🚀 Anushka's Personal Portfolio Website

A futuristic, cyberpunk-minimalist personal portfolio website built with clean **HTML, CSS, and Vanilla JavaScript**. Designed specifically for a first-year college student who is curious, ambitious, and just beginning her programming journey.

---

## 🎨 Theme & Aesthetic

- **Theme**: A fusion of cyberpunk computer interfaces, minimalist digital workspaces, personal computer operating systems (`ANUSHKA.OS`), and futuristic sci-fi aesthetics.
- **Color Palette**:
  - Background: `#080812` (Cosmic void)
  - Secondary background: `#11111F` (Deep indigo)
  - Cards: `#171729` (Glassmorphic cards)
  - Primary accent: `#A78BFA` (Glowing purple)
  - Secondary accent: `#67E8F9` (Subtle cyan highlight)
  - Main text: `#F5F3FF`
  - Muted text: `#A1A1B5`
- **Typography**:
  - Headings: `Space Grotesk`
  - Body: `Inter`
  - Small technical labels & system logs: `JetBrains Mono`

---

## 📂 Project Structure

```
portfolio/
├── index.html          # Main HTML5 structure with semantic sections
├── css/
│   └── style.css       # Complete CSS design system, responsive styles, animations
├── js/
│   └── main.js         # Interactive engine (canvas particles, cursor, terminal, tilt)
└── README.md           # Documentation & customization guide
```

---

## 🧭 Sections Included

1. **Navigation Bar**: Clean bar with glowing logo indicator, responsive hamburger menu, and quick-launch terminal button.
2. **Hero Section**:
   - Status badge: `● CURRENTLY LEARNING`
   - Header: `"Hey, I am Anushka"` with high-contrast, crystal-clear typography and luminous highlight.
   - Floating futuristic **Digital Student Identity Pass (`STUDENT_PASS // 2026-29`)** featuring your profile credentials, aesthetic avatar monogram with 35mm lens watermark, live lo-fi study beats equalizer, and daily fuel badge (`☕ Coffee & Curiosity`).
3. **About Me (`01 // THE HUMAN BEHIND THE SCREEN`)**:
   - Authentic beginner introduction.
   - Three core mindset cards: *Curious by Default*, *Beginner Mode: ON*, *Big Ideas, Small Steps*.
4. **My Learning Journey (`02 // ORIGIN STORY`)**:
   - A timeline of learning milestones: *The Beginning*, *Learning the Basics*, *Experimentation*, *What's Next?*.
5. **Things I'm Learning (`03 // SKILL TREE`)**:
   - Video game style skill tree with status badges: `LEARNING`, `EXPLORING NEXT`, and `LOCKED`.
6. **Things I Want to Explore (`04 // EXPLORATIONS & HOBBIES`)**:
   - Combined showcase celebrating your real hobbies and creative ambitions:
     - 📷 *Capturing & Documenting Life* (campus memories, aesthetic frames & mini-vlogs)
     - 🎨 *Graphic Designing & Visual Aesthetics* (typography, digital posters & color palettes)
     - 🎬 *Video Editing & Storytelling* (pacing, rhythm, sound design & cinematic cuts)
     - 💻 *Creative Coding & Interactive Web* (turning code into interactive art)
     - 🧭 *Exploring Things by Default* (curiosity, cozy cafes, new tools & learning in public)
     - 🤖 *AI & Modern Creative Tech* (generative workflows, tools & future horizons)
7. **ANUSHKA.OS System Panel**:
   - Computer-style status panel with live session uptime counter and progressive developer arc indicator.
8. **Contact Section (`05 // END OF TRANSMISSION`)**:
   - `[ SAY HELLO ]` button, copy-to-clipboard email utility, and links to GitHub and LinkedIn.
9. **Interactive Terminal Easter Egg (`>_ OS TERMINAL`)**:
   - Press the `` ` `` (backtick) key, or click the floating launcher or navigation button.
   - Commands: `help`, `about`, `journey`, `skills`, `explore`, `status`, `contact`, `coffee`, `sudo`, `clear`, `exit`.

---

## 🛠️ How to Customize Throughout College

### 1. Update Contact Links
In `index.html` (inside `<section id="contact">`):
- Change `mailto:anushka@example.com` to your real email.
- Change `https://github.com` to `https://github.com/your-username`.
- Change `https://linkedin.com` to `https://linkedin.com/in/your-username`.

### 2. Update Explorations & Hobbies as You Grow
In `index.html` (inside `<section id="explore">`):
- As you make video edits or design graphics, link your reels or design portfolio directly in the card footer.
- Add or swap new hobbies easily using the `.explore-card` template.

### 3. Unlock New Skills in the Skill Tree
In `index.html` (inside `<section id="skills">`):
- When you start learning JavaScript or Git, update the badge class from `badge-exploring` to `badge-learning`.
- To unlock a locked node, remove the `locked` class and change `badge-locked` to `badge-learning`.

---

## 💻 How to View Locally

Simply open `index.html` directly in any web browser, or run a local development server using Python:

```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

