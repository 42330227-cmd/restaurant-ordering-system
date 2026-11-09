# Image guide

Put ALL 10 photographs directly in `restaurant-ordering/public/images/`.
Use the exact filenames below, including their extensions. The website already
points to them. You do not need to edit the React files.

| Exact filename | Photo to download | Appears on | Code location |
|---|---|---|---|
| home-burger.JPG | Large burger photo | Home page banner | src/pages/Home.js |
| restaurant-interior.JPG | Restaurant interior | About page | src/pages/About.js |
| classic-burger.JPG | Classic Burger | Menu card and Cart after adding | src/data/foods.js |
| cheese-burger.JPG | Cheese Burger | Menu card and Cart after adding | src/data/foods.js |
| margherita-pizza.JPG | Margherita Pizza | Menu card and Cart after adding | src/data/foods.js |
| pepperoni-pizza.JPG | Pepperoni Pizza | Menu card and Cart after adding | src/data/foods.js |
| french-fries.JPG | French Fries | Menu card and Cart after adding | src/data/foods.js |
| chicken-sandwich.JPG | Chicken Sandwich | Menu card and Cart after adding | src/data/foods.js |
| cola.JPG | Cola | Menu card and Cart after adding | src/data/foods.js |
| fresh-lemonade.PNG | Fresh Lemonade | Menu card and Cart after adding | src/data/foods.js |

## Windows instructions
1. Extract the ZIP first and open restaurant-ordering in VS Code.
2. Download the matching photograph for each filename.
3. Save or export it using the format shown in the filename. Renaming a file extension does not convert the image.
4. In File Explorer, enable View > Show > File name extensions.
5. Name the exported image exactly as shown, then copy it into public/images.
6. Choose Replace when Windows asks. Avoid adding a second extension by mistake.
7. Refresh the website. Use a wide photo for the Home banner and restaurant interior.

Home and About use their paths in the page file. All eight menu/cart image paths
are stored in src/data/foods.js. Cart.js displays the image of the selected food;
there are no additional Cart-only photographs. Use your own or properly licensed photos.
