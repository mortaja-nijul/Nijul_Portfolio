<div align="center">

# Mortaja Nijul: Portfolio

**My projects, research and contact details on one page**

A portfolio in plain HTML, CSS and JavaScript, in English and Bangla. No framework, no template and no build step.

<a href="https://nijul.vercel.app"><img src="https://img.shields.io/badge/Live%20site-Vercel-0E7490?style=for-the-badge&logo=vercel&logoColor=white" alt="Live site"></a>

<img src="https://img.shields.io/badge/HTML-C2410C?style=for-the-badge&logo=html5&logoColor=white" alt="HTML">
<img src="https://img.shields.io/badge/CSS-1D4ED8?style=for-the-badge&logo=css&logoColor=white" alt="CSS">
<img src="https://img.shields.io/badge/JavaScript-20232A?style=for-the-badge&logo=javascript&logoColor=F7DF1E" alt="JavaScript">

</div>

---

<p align="center"><a href="https://nijul.vercel.app"><img src="docs/home.png" width="100%" alt="Home page: my name, photo, a stats bar and three cards on a dark aqua background"></a></p>

| Projects with filters | Light mode |
|---|---|
| ![Project cards in browser frames](docs/work.png) | ![Home page in light colours](docs/light.png) |

<p align="center">
  <img src="docs/bangla.png" width="68%" alt="Home page in Bangla">
  <img src="docs/phone.png" width="21%" alt="Home page on a phone">
</p>

## Sections

| Section | What is there |
|---|---|
| **About** | Who I am and what I work on |
| **Journey** | Education, research, a certificate and a contest |
| **Work** | Seven projects with pictures, live demos and code |
| **Research** | Results of my final-year research on Bangla sentiment |
| **Skills** | Languages and tools I used in the projects |
| **Contact** | My links and a form |

## Features

| | |
|---|---|
| **English and Bangla** | One button changes the whole page |
| **Light and dark** | And five colour sets to choose from |
| **Project details** | Why I made it, what it does and how it is tested |
| **Filters and search** | Press `Ctrl` + `K` to jump to any project or section |
| **Every screen size** | Computer, tablet and phone |
| **Remembers you** | Language and colours are kept in the browser |
| **Contact form** | Opens a ready email. Nothing is stored |
| **Easy to use for everyone** | Keyboard support, a skip link, and no motion for people who turn it off |

## Project structure

```
.
├── index.html              # the whole page
├── about.html, projects.html, research.html, contact.html
│                           # old addresses, they open the right section
├── assets/
│   ├── style.css           # colours, sizes and layouts
│   ├── main.js             # language, colours, filters, search and the form
│   ├── bangla.js           # all Bangla text
│   ├── projects/           # pictures of the projects
│   ├── fonts/              # Inter, Sora and Hind Siliguri (SIL Open Font License)
│   ├── portrait.webp, avatar.webp
│   └── Nijul_CV.pdf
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

The code (HTML, CSS and JavaScript) is under the [MIT License](LICENSE) © 2026–2027 Khandokar Mortaja Nijul.

My photo, my biography, the text about my research and the pictures of my projects are not included. Please do not reuse them without asking me.
