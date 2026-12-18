# Brown Society - Project Notes

## Business (chosen)
**Brown Society** (small coffee shop / cafe). Imaginary but realistic local cafe.

## Slogan
"Fresh coffee, warm moments."

## Figma / Design choices
- **Colors (3):**
  - Coffee Brown: `#6B4F3A` (primary, buttons, headings accents)
  - Cream: `#F6F1EC` (soft backgrounds)
  - Espresso: `#2C2420` (text/footer)
  - Supporting neutral: `#FFF9F5` page background, `#FFFFFF` cards
- **Font:** Poppins (Google Fonts)
- **Figma reference files:** see `design/` folder (SVG mockups for desktop home, mobile home, and thank-you modal screen). These can be opened in a browser or imported into Figma as reference.

## Pages
- `index.html` - Home (welcome, 3 featured items with prices, opening hours, Today's Offer button, Order Now button opens Thank You modal)
- `products.html` - Menu/Products (3 categories: Hot Coffee, Cold Drinks & Snacks, Sweet Treats & Price List table)
- `order.html` - Order/Booking form (name, phone, item, quantity)

## Interactivity (script.js)
- **Today's Offer button:** toggles a message showing "Buy any coffee and get a FREE cookie" + free delivery note.
- **Order Now (Home):** opens a Thank You modal/screen with a link to the order page.
- **Place Order:** validates name (asks for name if empty), checks phone/item/quantity, then thanks the customer and shows the total based on item price x quantity.
- **Rule:** Free delivery on orders of 5 or more items (otherwise standard delivery).

## How to run
Open `index.html` in any browser. No build tools needed.

## Files
- index.html, products.html, order.html
- style.css (shared styles, Flexbox menu + featured grid, responsive/mobile)
- script.js (offer, modal, order calculation/validation)
- design/home-desktop.svg, design/home-mobile.svg, design/thank-you-modal.svg
