# Installation Guide (beginner friendly)

1. **Extract the ZIP.** Right-click `Harshada-Portfolio.zip` and choose "Extract All" (Windows) or double-click it (Mac).
2. **Install Node.js** (once). Download the LTS version from https://nodejs.org and install it. Check it worked: open a terminal and run `node -v`.
3. **Open the folder in VS Code.** Start VS Code, then File > Open Folder, and choose the extracted `portfolio` folder.
4. **Open the terminal in VS Code:** Terminal > New Terminal.
5. **Install the dependencies:** run `npm install`. This downloads the libraries the site needs into a `node_modules` folder. It can take a minute.
6. **Start the site:** run `npm run dev`.
7. **Open the site:** the terminal shows a link like `http://localhost:5173`. Ctrl+click it, or paste it into your browser. Press Ctrl+C in the terminal to stop.
8. **Edit your information:** open `src/data/portfolio.js`. Change text, add project links (`github`, `live`), save, and the browser updates automatically.
9. **Replace your resume:** put your new PDF in the `public` folder with the same name `Harshada_Deshmukh_Resume.pdf` (or change `resume` and `resumeFileName` in `portfolio.js`).
10. **Replace your profile image:** add your photo to `src/assets/images/` (for example `profile.jpg`) and change the import at the top of `src/sections/Hero.jsx` to `../assets/images/profile.jpg`.
11. **Build for production:** run `npm run build`. The finished site is in the `dist` folder.
12. **Deploy:**
    - **Vercel:** push the project to GitHub, go to vercel.com, choose "Add New Project", import the repository and click Deploy. Vercel detects Vite automatically.
    - **Netlify:** push to GitHub, choose "Add new site" > "Import from Git". Build command `npm run build`, publish directory `dist`.
    - Or drag the `dist` folder onto https://app.netlify.com/drop.
