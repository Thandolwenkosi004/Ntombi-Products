ZINZINO & TRUE ORGANICS
PRODUCT SHOWCASE WEBSITE
========================================

OVERVIEW
--------
A fast, mobile-friendly website that advertises two product ranges:
Zinzino and True Organics.

Visitors can browse products, view prices, and place an order with
one tap on WhatsApp. There are no forms or sign-ups.


FEATURES
--------
• Two product ranges
  The home page lets visitors choose a range. Each range has its own
  page showing every product and its price.

• Order on WhatsApp
  Every "Order" button opens WhatsApp with a ready-made message
  naming the selected product.

• Mobile first
  The layout adapts to phones, tablets, and desktops. The menu
  collapses on smaller screens.

• Modern design
  Dark plum theme, soft product photo panels, hover effects, and
  gentle scroll animations.

• Customer reviews and FAQ
  Sections are included on the home page.

• Simple technologies
  Built with plain HTML, CSS, and JavaScript. No frameworks,
  build step, or installation required.


WEBSITE PAGES
-------------
index.html
  Home page: introduction, range selection, reviews, FAQ, and contact.

zinzino.html
  Zinzino products and prices.

true-organics.html
  True Organics products and prices.


PROJECT STRUCTURE
-----------------
index.html          Home page
zinzino.html        Zinzino range page
true-organics.html  True Organics range page
style.css           All styling (colours, layout, and mobile layout)
script.js           WhatsApp links, mobile menu, and scroll animations
*.png               Product and range photos


HOW TO EDIT THE WEBSITE
-----------------------

1. CHANGE A PRODUCT PRICE

   Open zinzino.html or true-organics.html. Find the product card
   and edit its price.

   Example:
       <span class="pr">R140</span>


2. CHANGE THE WHATSAPP NUMBER

   Open script.js and edit the first line.

   Use the international format without the plus sign (+) or spaces.

   Example:
       var WA='27835028339';


3. ADD A PRODUCT

   Copy an entire product card block:

       <article class="card rv"> ... </article>

   Paste it after another product card on the relevant range page.
   Then update the product name, description, price, photo filename,
   and data-order name.


4. CHANGE THE COLOURS

   Open style.css. The colour settings are near the top of the file.
   Look for variables such as --bg and --acc.

   Changing these values updates the colours throughout the website.


RUN THE WEBSITE ON YOUR COMPUTER
--------------------------------
1. Download or clone the repository.
2. Open index.html in any web browser.
   Alternatively, use the Live Server extension in Visual Studio Code.

IMPORTANT:
Keep all website files in the same folder so that the pages, styles,
and images can link correctly.


DEPLOY THE WEBSITE ON GITHUB PAGES
----------------------------------
1. Make sure index.html is in the top-level folder of the repository.
2. Open the repository on GitHub.
3. Go to Settings > Pages.
4. Under "Build and deployment", select "Deploy from a branch".
5. Select the main branch and the /(root) folder.
6. Click Save.
7. After a minute or two, the website should be available at:

   https://<your-username>.github.io/<repository-name>/


TECHNOLOGIES USED
-----------------
• HTML5
• CSS3 (custom properties, grid, flexbox, and responsive media queries)
• Vanilla JavaScript
• Google Fonts (Poppins and Pacifico)


NOTES
-----
• Product names, descriptions, and prices can be changed at any time.
• Product photos are for illustration. Replace them with the client's
  own photos where available.
