# Samra Mahmudova — Personal Portfolio

A responsive, four-page portfolio for Samra Mahmudova, an Information Systems student. The visual identity pairs warm ivory, charcoal, editorial serif typography, and a restrained burgundy accent.

## Features

- Separate Home, About, Projects, and Contact pages with shared navigation and styling.
- Responsive mobile navigation, keyboard support, skip links, and reduced-motion handling.
- Scroll-triggered reveals, an interactive learning timeline, and expandable project case studies.
- Project video thumbnails and embedded YouTube players, with links to the original videos.
- Explicit editable placeholders for personal details, skills, achievements, and contact links that were not provided.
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
├── README.md
├── assets/
│   └── favicon.svg
├── css/
│   └── style.css
└── js/
    └── main.js
```

## Run locally

Open `index.html` directly in a browser, or start a simple static server from this folder:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy with GitHub Pages

1. Push this folder to the GitHub repository you want to publish.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch containing the site and the `/ (root)` folder, then save.
5. GitHub Pages will publish the site from `index.html`. The site uses relative paths and does not require a repository URL or username to be hard-coded.

## Personalize before sharing

- Replace bracketed placeholders in `about.html` and `contact.html`.
- Add only skills, milestones, and achievement badges that you can substantiate.
- Add your own GitHub/social profile links in the footer and contact page.
- Optional: revise project descriptions after verifying any additional details in the original videos.
