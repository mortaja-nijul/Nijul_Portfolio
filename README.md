<div align="center">

# Mortaja Nijul: Portfolio

**My projects, research and contact details in one place**

A five-page website in plain HTML, CSS and JavaScript. No framework, no template and no build step.

<a href="https://nijul.vercel.app"><img src="https://img.shields.io/badge/Live%20site-nijul.vercel.app-176B52?style=for-the-badge&logo=vercel&logoColor=white" alt="Live site"></a>

<img src="https://img.shields.io/badge/HTML5-C2410C?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
<img src="https://img.shields.io/badge/CSS-1D4ED8?style=for-the-badge&logo=css&logoColor=white" alt="CSS">
<img src="https://img.shields.io/badge/JavaScript-A16207?style=for-the-badge&logo=javascript&logoColor=white" alt="JavaScript">

</div>

---

<p align="center"><img src="docs/home.png" width="100%" alt="Home page with my name, photo and two buttons"></p>

| Projects | Dark colours |
|---|---|
| ![Projects page with filters](docs/projects.png) | ![Home page in dark colours](docs/dark.png) |

<p align="center"><img src="docs/phone.png" width="26%" alt="Projects page on a phone"></p>

## Pages

| Page | What is there |
|---|---|
| [Home](index.html) | Who I am, my latest project and what I work on |
| [About](about.html) | Background, interests and education |
| [Projects](projects.html) | Projects with pictures, live demos and code, and filters |
| [Research](research.html) | My final-year research on Bangla sentiment |
| [Contact](contact.html) | A form and my links |

## Features

| | |
|---|---|
| **Every screen size** | A menu button appears on a phone |
| **Light and dark** | One button, and the choice is kept |
| **Project filters** | Applications, graphics, networks or databases |
| **Download CV** | A button on the home page saves my one-page CV |
| **Contact form** | It checks what you wrote, then opens a ready email. Nothing is stored |
| **Keyboard and screen readers** | A skip link and a name for every control |

## Project structure

```
.
├── index.html, about.html, projects.html, research.html, contact.html
├── assets/
│   ├── style.css           # all colours, sizes and layouts
│   ├── main.js             # menu, theme, filters and the form
│   ├── projects/           # pictures of the projects
│   ├── Nijul_CV.pdf        # my CV, opened by the button on the home page
│   └── profile.jpg
└── docs/                   # pictures for this page
```

## Run locally

```bash
git clone https://github.com/mortaja-nijul/Nijul_Portfolio.git
cd Nijul_Portfolio
python3 -m http.server 8000     # http://localhost:8000
```

You can also just open `index.html`. Vercel puts every change on `main` online.

## Author

**Khandokar Mortaja Nijul**, Computer Science and Engineering, Daffodil International University

[Portfolio](https://nijul.vercel.app) · [GitHub](https://github.com/mortaja-nijul) · [LinkedIn](https://www.linkedin.com/in/mortaja-nijul-9a5a9b1ba)

## License

The code (HTML, CSS and JavaScript) is under the [MIT License](LICENSE) © 2026 Khandokar Mortaja Nijul.

My photo, my biography, the text about my research and the pictures of my projects are not included. Please do not reuse them without asking me.
