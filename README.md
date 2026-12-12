# Samra Mahmudova — Personal Portfolio

A responsive, four-page portfolio for Samra Mahmudova, a Computer Science student at ADA University. The visual identity pairs warm ivory, charcoal, editorial serif typography, and a restrained burgundy accent.

## Features

- Separate Home, About, Projects, Contact, and Samra’s Secret World pages with shared navigation and styling.
- Responsive mobile navigation, keyboard support, skip links, and reduced-motion handling.
- Scroll-triggered reveals, an interactive learning timeline, and expandable project case studies.
- Project video thumbnails and embedded YouTube players, with links to the original videos.
- A “Currently Learning” section that distinguishes Samra’s degree subject from areas of interest.
- Instagram and GitHub profile links, plus a recognizable repository icon in every page header and footer.
- Samra’s Secret World: a five-level 2D adventure with an illustrated map, a movable explorer, eight mansion keepsakes, garden discoveries, a drag-and-rotate scrapbook, an environmental symbol lock, and a final clue-wheel treasure chamber. Keyboard, touch-pad, and click-to-walk controls are available. Points, unlocked levels, discoveries, scrapbook layout, clues, and earned badges save in local storage; older game saves are migrated without discarding collected progress. Visitors can skip straight to Samra’s complete profile without changing saved progress.
- Optional sound effects made with the browser’s Web Audio API; no music files or external game services are required.
- No framework, package manager, or build step required.

## Project videos

1. **Digital logic:** [Breadboard Guide: Constructing Logic Gates and Understanding the Circuit](https://youtu.be/x8UsmFHUHb0?si=diVqLaLj_35HTnl9)
2. **Hour of Code slot:** [Hour of AI 2026: Our Presentation & Best Moments](https://youtu.be/5RlGd-yD3Mc?si=lzPp7p_Iz-GHhXCI)
3. **Robotics:** [Coding & Testing a Line-Drawing LEGO Mindstorms EV3](https://youtu.be/kHuikYJ1Z28?si=A8l0MgeJS7AdMwoi)

Descriptions are intentionally limited to what is supported by each video's published title and the project category provided for this portfolio. Add any further verified details when editing the project entries in `projects.html`.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- YouTube embeds and thumbnails
- Google Fonts (DM Sans, DM Mono, and Playfair Display), with local system-font fallbacks

## Structure

```text
.
├── index.html
├── about.html
├── projects.html
├── contact.html
├── game.html
├── README.md
├── assets/
│   └── favicon.svg
├── css/
│   ├── style.css
│   ├── game.css
│   └── game-world.css
└── js/
    ├── main.js
    └── game.js
```

## Run locally

Open `index.html` or `game.html` directly in a browser, or start a simple static server from this folder:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

The game saves its progress in the browser’s local storage. Use **WASD** or the arrow keys to walk, the on-screen directional pad on touch devices, or click a keepsake to walk up and inspect it. **Skip Game** opens the full profile without changing saved progress. **Back to Game** returns to the adventure, and **Play Again** resumes saved progress or offers a fresh run after completion. Use **Reset Progress** and confirm to clear the saved game.

## Deploy with GitHub Pages

1. Push this folder to the GitHub repository you want to publish.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch containing the site and the `/ (root)` folder, then save.
5. GitHub Pages will publish the site from `index.html`. The site uses relative paths and does not require a repository URL or username to be hard-coded.

## Personalize before sharing

- Optional: revise project descriptions after verifying any additional details in the original videos.
