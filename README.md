# Urban Bites - Restaurant Ordering System
CSCI426: Advanced Web Programming - Project Phase 1

A responsive React frontend for browsing meals, filtering/searching the menu,
adding meals to a cart, changing quantities and submitting a demonstration order.
The Contact form demonstrates controlled inputs. Orders and messages are local demos.

## Run in Windows / VS Code
Extract this ZIP. Open the restaurant-ordering folder (the one containing package.json).
Open Terminal > New Terminal and run:
```powershell
npm install
npm start
```
Open http://localhost:3000. Internet is needed for the first npm install.
Do not create another CRAO project inside this folder; the React project is included.

## Pages
- Home: restaurant introduction and banner.
- About: introduction and restaurant photograph.
- Services: ordering, takeaway and delivery descriptions.
- Contact: name, email and message form that opens a prefilled email to the listed contact address.
- Menu: dynamic food list with search/category filtering and Add to Cart.
- Cart: dynamic quantities, removal, total and demo order status.

## Images - do this first
Read IMAGE_GUIDE.md. Save replacement photos in public/images using the exact
filenames and extensions listed there. No image URL is used.
Menu data and food image filenames: src/data/foods.js.
Home image: src/pages/Home.js. About image: src/pages/About.js.

## Course techniques
Week 1: JavaScript, arrow functions, imports/exports, map and ternary conditions.
Week 2: components, props, JSX, lists, NavBar.
Week 3: BrowserRouter, Link, Routes, Route and pages folder.
Week 4: useState, onClick, onChange and state updates.
Week 5: forms, callbacks, spread, map, filter and push.
Ordinary JavaScript is also used for loops, arithmetic, if, toLowerCase,
includes and toFixed. CSS uses grid, flex and media queries for responsiveness.
The application combines lecture concepts into a project; it is not copied verbatim
from lecture examples. No Redux, TypeScript, custom hooks or backend is used.

## Important behavior
Cart state stays while navigating, but refresh resets it. The demo order status
resets when leaving the Cart page. No payment, real delivery service or database is connected.
The Contact form uses a `mailto:` link: the visitor's email app must be configured
and the visitor must press Send. It does not send messages automatically.

## Project files
- src/index.js: starts React.
- src/App.js: routes and shared cart state/functions.
- src/components/: NavBar.js and Footer.js.
- src/pages/: six page components.
- src/data/foods.js: eight menu records.
- src/styles/style.css: responsive stylesheet.
- public/index.html: root HTML document.
- public/images/: replaceable PNG photos.
- docs/Project_Report.pdf: report with title, abstract, design, technologies and snippets.
- docs/Project_Report.md: editable source of that report.
- SUBMISSION_CHECKLIST.md: remaining submission steps.

## Screenshots - required before submission
Add your actual app screenshots using the filenames below. These links become visible
once you save those files; screenshots are not included in this package yet.

![Home desktop](screenshots/home-desktop.png)
![Menu desktop](screenshots/menu-desktop.png)
![Cart desktop](screenshots/cart-desktop.png)
![Home mobile](screenshots/home-mobile.png)

## Git and GitHub
Create an empty GitHub repository, then run these commands in this project folder.
Replace YOUR_USERNAME and YOUR_REPOSITORY with your real names.
```powershell
git init
git add .
git commit -m "Add restaurant React frontend"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```
After replacing images, make another real commit:
```powershell
git add public/images
git commit -m "Add restaurant and food photographs"
git push
```
After adding screenshots, commit them too. Do not fabricate earlier commits.

## Build and deployment
```powershell
npm run build
```
Deploy this repository as a Create React App on Netlify or Vercel.
Build command: npm run build. Output directory: build.
Netlify's public/_redirects and Vercel's vercel.json provide SPA route fallbacks.
GitHub Pages would need an additional base-path/routing setup; this package targets
Netlify or Vercel. Add your real repository and deployed website URLs below.

Repository URL: TO BE ADDED
Website URL: TO BE ADDED

## Photo credits
Replace this section with the source/author/license of each photograph you choose.
The current labelled placeholders are generated blank replacement guides.
