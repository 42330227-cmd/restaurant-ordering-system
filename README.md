# Urban Bites | CSCI426

**Phase 2** | [Application and setup](phase2/) | [PDF report](phase2/docs/CSCI426_Urban_Bites_Phase2.pdf) | [Screenshots](phase2/docs/screenshots/)

Open **phase2/** for the React frontend, Node.js API and XAMPP database schema. The original frontend remains at the repository root for Phase 1.

---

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


