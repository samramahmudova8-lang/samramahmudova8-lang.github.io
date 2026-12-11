# Samra Mahmudova — Personal Portfolio

A responsive, four-page portfolio for Samra Mahmudova, a Computer Science student at ADA University. The visual identity pairs warm ivory, charcoal, editorial serif typography, and a restrained burgundy accent.

## Features

- Separate Home, About, Projects, Contact, and Samra Quest pages with shared navigation and styling.
- Responsive mobile navigation, keyboard support, skip links, and reduced-motion handling.
- Scroll-triggered reveals, an interactive learning timeline, and expandable project case studies.
- Project video thumbnails and embedded YouTube players, with links to the original videos.
- A “Currently Learning” section that distinguishes Samra’s degree subject from areas of interest.
- Instagram and GitHub profile links as the contact methods.
- The Samra Quest: a five-level browser game with avatars, accessible controls, local progress saving, points, and achievements.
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
│   └── game.css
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

The game saves its progress in the browser’s local storage. Use **Restart** in the game to begin a new adventure and clear the saved game progress.

## Deploy with GitHub Pages

1. Push this folder to the GitHub repository you want to publish.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch containing the site and the `/ (root)` folder, then save.
5. GitHub Pages will publish the site from `index.html`. The site uses relative paths and does not require a repository URL or username to be hard-coded.

## Personalize before sharing

- Optional: revise project descriptions after verifying any additional details in the original videos.
