# Personal Portfolio Website (React)

## How to run
1. Install Node.js (LTS version) from nodejs.org
2. Open this folder in VS Code and open the terminal
3. `npm install`
4. `npm run dev`
5. Open the link shown in the terminal (usually http://localhost:5173)

`npm run build` creates the final website in the `dist` folder.

## Before submitting
Edit `src/data.js`: name, email, GitHub, LinkedIn, education, skills, projects, certificates.
Photo and resume: copy the files into `public/` and write their names in `data.js`.
Change the page title in `index.html` if your name is different.

## Folder structure
    src/
      main.jsx        starting point
      App.jsx         joins all sections, handles dark/light theme
      data.js         all personal details
      style.css       design and mobile layout
      components/     one file for each section

## Features
- Sections: Home, About, Education, Skills, Projects, Contact (and Certificates)
- Dark / light theme, saved in the browser
- Typing effect on the home page
- Active menu highlight and mobile menu
- Project filter and search
- Contact form validation (opens the visitor's email app)
- Copy email button
- Scroll progress bar and go to top button

## React concepts used
| Concept | Where |
|---|---|
| Components | every file in `components/` |
| Props | `Navbar` gets `theme` and `toggleTheme` |
| useState | menu, form, filter, typing text |
| useEffect | theme saving, scroll events, typing timer |
| map / filter | lists of skills and projects |
