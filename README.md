# Airplane Attack Game

A 3D airplane combat game built as a full-stack web application with real-time multiplayer support.

<!-- TODO: Add a banner / hero screenshot here -->
<!-- ![Airplane Attack Game Banner](docs/images/banner.png) -->

---

## Technology Stack

| Layer        | Tech                                                          |
|--------------|---------------------------------------------------------------|
| **Frontend** | React 18, TypeScript, Three.js, Vite, Zustand                 |
| **Backend**  | Node.js 20, Express, Socket.io, TypeORM, JWT                  |
| **Database** | PostgreSQL 16                                                 |
| **Infra**    | Docker Compose, Nginx (reverse proxy)                         |
| **Docs**     | Swagger / OpenAPI (auto-generated from JSDoc)                 |

---

## Core Features

- **Main Menu & Jet Selection** — F-16, F-22, Su-57, and Stealth aircraft
- **Game Modes** — Mission, Survival, Multiplayer (PvP / Team)
- **Weapons System** — Machine gun, missiles, laser, bombs
- **Enemy Variety** — Small, fast, heavy bomber, and boss enemies
- **Maps** — Ocean, Desert, Snow, City, Night Sky
- **Dynamic Weather** — Rain, clouds, thunder effects
- **Upgrade System** — Engine, armor, missile, fuel, radar improvements
- **Reward System** — Coins, XP, and daily rewards
- **Mobile Controls** — Virtual joystick, fire button, and tilt support
- **Online Leaderboard** — Real-time global rankings

---

## Future Plans

- [ ] **VR / AR Support** — Immersive cockpit experience with VR headsets
- [ ] **Clan & Squadron System** — Create teams, clan wars, and squadron rankings
- [ ] **Voice Chat** — In-game voice communication for team modes
- [ ] **AI-Powered Enemies** — Smarter enemy behavior using machine learning
- [ ] **Custom Jet Skins & Workshop** — Player-created liveries and skins marketplace
- [ ] **Seasonal Events & Battle Pass** — Limited-time missions and rewards
- [ ] **Cross-Platform Play** — Native iOS and Android clients
- [ ] **Replay & Spectator Mode** — Record matches and watch live games
- [ ] **Tournament System** — Scheduled competitive events with prizes
- [ ] **Advanced Physics Engine** — Realistic flight dynamics and damage modeling

---

## Screenshots

<!-- TODO: Replace the placeholders below with real images once captured -->

| Main Menu                               | Jet Selection                                   |
|-----------------------------------------|-------------------------------------------------|
| ![Main Menu](docs/images/main-menu.png) | ![Jet Selection](docs/images/jet-selection.png) |

| Gameplay                              | Multiplayer                                 |
|---------------------------------------|---------------------------------------------|
| ![Gameplay](docs/images/gameplay.png) | ![Multiplayer](docs/images/multiplayer.png) |

---

## How to Add Images to This README

Follow these steps to add screenshots/banners to the README.

### 1. Capture images from the running game

Start the project (`docker compose up --build`) and open `http://localhost`. Take screenshots using:

- **Windows** — `Win + Shift + S` (Snipping Tool)
- **In-browser** — DevTools → Run command `Capture full size screenshot`

Recommended shots:

- **Banner / hero** — wide gameplay scene (1920×600 or 1280×400)
- **Main menu** — landing screen
- **Jet selection screen** — show the 4 aircraft
- **Gameplay** — combat action with HUD
- **Multiplayer lobby / match**
- **Map variety** — one shot per map (Ocean, Desert, Snow, City, Night)

### 2. Place images inside the repo

Create a dedicated folder so they live next to the code:

```text
airplane-attack-game/
└── docs/
    └── images/
        ├── banner.png
        ├── main-menu.png
        ├── jet-selection.png
        ├── gameplay.png
        └── multiplayer.png
```

> Use **PNG** for UI/menus (sharp text) and **JPG** for in-game scenes (smaller size). Keep each file under **500 KB** — compress with [TinyPNG](https://tinypng.com) if needed.

### 3. Reference them in this README

Markdown image syntax (relative path from the README):

```markdown
![Alt text describing the image](docs/images/your-image.png)
```

For a banner that links to the live game:

```markdown
[![Banner](docs/images/banner.png)](http://localhost)
```

For a two-column screenshot layout, use a markdown table (see the Screenshots section above).

### 4. Free image sources (if you don't have screenshots yet)

While the game UI is being built, you can use placeholders from:

- **[Unsplash](https://unsplash.com/s/photos/fighter-jet)** — free high-res jet/aviation photos
- **[Pexels](https://www.pexels.com/search/airplane/)** — free aviation imagery
- **[Pixabay](https://pixabay.com/images/search/jet%20fighter/)** — free fighter jet visuals
- **[itch.io game assets](https://itch.io/game-assets/free)** — free 2D/3D game art

> **License note:** check each image's license before committing. Stick to Unsplash/Pexels/Pixabay (royalty-free) or CC0 assets to avoid attribution issues.

### 5. Commit and push

```bash
git add docs/images/ README.md
git commit -m "docs: add screenshots to README"
```
