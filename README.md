# Sahil Borse | Developer Portfolio

Personal portfolio of **Sahil Sachin Borse**, a Computer Engineering student (B.E., Savitribai Phule Pune University, 2023–2027) working in data analytics and full stack development.

**Live site:** https://sahilborse824.github.io

## Features

- **3D background:** a Three.js particle field that reshapes itself as you move between sections. Drag the background to rotate it.
- **Interactive tech sphere:** a draggable 3D cloud of the technologies I use.
- **Live project previews:** animated canvas scenes for each project that respond to the mouse. They use sample data for illustration; the section says so.
- **Five themes:** Violet, Ocean, Sunset, Black and White, switched with one button. The choice is remembered.
- **Skills and certificates:** category tabs with logo tiles and filterable certificate cards.
- **Contact form:** messages are emailed through FormSubmit, with WhatsApp, email, GitHub and LinkedIn links beside it.
- **Keyboard controls:** `1`–`7` or the left and right arrow keys jump between sections, `T` changes theme, `P` pauses motion.
- **Responsive and accessible:** works on phones and laptops, and respects the "reduce motion" setting.

## Built with

HTML, CSS and vanilla JavaScript, plus [Three.js](https://threejs.org/) (r128) for the 3D background. No build step and no framework.

## Project structure

```
├── index.html          page content
├── css/style.css       styles and themes
├── js/
│   ├── main.js         navigation, skills, certificates, themes, 3D background
│   ├── projects.js     animated project scenes
│   └── contact.js      contact form
└── assets/
    ├── photo.png       profile photo
    ├── icons/          technology and social logos
    ├── shots/          optional project screenshots
    └── Sahil_Borse_Resume.pdf
```

## Run locally

1. Download or clone this repository.
2. Open the folder in VS Code and install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

An internet connection is needed for Three.js and the Google Fonts. The contact form only works on a web server (Live Server or the published site), not from a double-clicked file.

## Customise

| What | Where |
| --- | --- |
| Text, experience, contact links | `index.html` |
| Skills, certificates, projects | top of `js/main.js` |
| Colours and themes | top of `css/style.css` |
| Project screenshots | save as `assets/shots/devflow.png`, `powerwise.png`, `cricket.png`, `defence.png`, `ev.png` to show them in "View details" |
| Photo | replace `assets/photo.png` (a transparent-background cut-out looks best) |

## Contact form

The form posts to [FormSubmit](https://formsubmit.co), which emails the messages to the address set in `js/contact.js`. The first submission after publishing sends an activation email that must be confirmed once.


## Credits

- 3D graphics: [Three.js](https://threejs.org/)
- Technology logos: [Devicon](https://devicon.dev/) and [Simple Icons](https://simpleicons.org/). Trademarks belong to their owners.
- Font: Poppins via Google Fonts
- Contact form delivery: [FormSubmit](https://formsubmit.co)

## Contact

[GitHub](https://github.com/sahilborse824) · [LinkedIn](https://linkedin.com/in/sahilborse595ba0297) · sahilborse824@gmail.com
