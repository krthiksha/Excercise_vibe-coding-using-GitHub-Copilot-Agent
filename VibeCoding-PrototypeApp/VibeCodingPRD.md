# Fruit Cart Prototype PRD

## 1. Title & Overview
- **App name**: Fruit Cart Prototype
- **Summary**: A static client-side web app that lets shoppers browse fruit products, view details, add items to a cart, and complete a checkout summary.
- **Prototype goal**: Demonstrate core commerce flows using HTML, CSS, and JavaScript with a left-side navigation menu and emoji-based product visuals.

## 2. Purpose & Vision
- **Purpose**: Build a small storefront prototype for online shoppers that shows product browsing, details, cart management, and checkout summary.
- **Vision**: A clean, approachable fruit-shopping experience with responsive layout behavior that works on desktop and phone devices.

## 3. Target Audience
- **Primary user**: Casual online shoppers interested in ordering products via a simple browser-based prototype.
- **Devices**: Desktop and phone devices.
- **Behavior**: Wants to browse products, select quantities, manage cart contents, and confirm an order without backend complexity.

## 4. Scope
### In scope
- Client-side app using HTML, CSS, and JavaScript only.
- Pages: `Products`, `ProductDetails`, `ShoppingCart`, and `Checkout`.
- Left-side navigation menu that collapses to an abbreviation below 300px width.
- Sample dataset of 10 fruit products with emoji representations.
- Basic styling and mobile-friendly layout.
- Simple cart management and checkout summary.

### Out of scope
- Backend services.
- Authentication.
- Payment processing.
- Database integration.
- Advanced filtering, search, or user accounts.

## 5. High-Level Use Cases
- **Browse products**
  - User opens the `Products` page.
  - User sees fruit name, emoji image, price per unit, quantity selector, and add-to-cart controls.
- **View product details**
  - User selects a product and opens the `ProductDetails` page.
  - User sees name, description, price, emoji image, and a back link to `Products`.
- **Manage cart**
  - User opens the `ShoppingCart` page.
  - User sees items with name, quantity, and total price per product.
  - User can update quantity and remove items.
- **Checkout**
  - User opens the `Checkout` page.
  - User sees order summary and grand total.
  - User can click `Process Order` to confirm.
- **Responsive navigation**
  - Left-side menu links to all pages.
  - Menu collapses to a one- or two-letter abbreviation when width drops below 300px.

## 6. Page Requirements
### Products
- Display all 10 fruit products.
- Show product name, emoji image, price per unit, quantity selector, and add-to-cart action.
- Add selected quantity to the shopping cart.

### ProductDetails
- Display selected product details: name, description, price per unit, and emoji image.
- Include navigation back to the `Products` page.
- Optionally include add-to-cart controls.

### ShoppingCart
- Display cart items with product name, selected quantity, and total price per line.
- Allow updating quantity and removing products.
- Display cart subtotal.

### Checkout
- Display a summary of purchased products: name, quantity, and price.
- Show the grand total clearly.
- Provide a `Process Order` button.
- Show a confirmation message after order processing.

## 7. Navigation & Layout
- **Left-side navigation menu**
  - Always visible on larger screens.
  - Contains links to `Products`, `ProductDetails`, `ShoppingCart`, and `Checkout`.
  - Collapses to a 1–2 letter abbreviation when the display width drops below 300px.
- **Layout behavior**
  - Dynamic UI that scales automatically for desktop and phone devices.
  - Use a sidebar + main content layout.
  - Use responsive breakpoints and simple collapse behavior.
- **Routing**
  - Use separate HTML pages or client-side routing to allow page navigation.
  - Ensure navigation is clear and accessible.

## 8. Data Model
### Product schema
- `id`
- `name`
- `description`
- `pricePerUnit`
- `unit`
- `emoji`

### Sample dataset
The dataset should include 10 fruit products, for example:
- 🍎 Apple — $1.20 / item
- 🍌 Banana — $0.30 / item
- 🍇 Grapes — $2.50 / pound
- 🍊 Orange — $0.80 / item
- 🍓 Strawberry — $3.00 / pound
- 🍍 Pineapple — $4.00 / item
- 🥭 Mango — $1.50 / item
- 🍑 Peach — $1.80 / item
- 🍈 Melon — $0.90 / pound
- 🍒 Cherry — $2.75 / ounce

### Cart model
- `productId`
- `quantity`
- line total price calculated from quantity and `pricePerUnit`

## 9. UI / Styling Requirements
- **Visual style**
  - Basic but appealing styling.
  - Clear typography, spacing, and color contrast.
  - Soft colors and clean card layout.
- **Responsiveness**
  - UI scales for desktop and phone sizes.
  - Sidebar and main content adapt to narrow screens.
- **Accessibility**
  - Use semantic HTML.
  - Use labels for buttons, forms, and links.
  - Include meaningful emoji labels.

## 10. Technical Requirements
- **Stack**: HTML, CSS, JavaScript only.
- **Static prototype**: No backend calls, database access, or authentication.
- **Data**: Loaded from a sample dataset file or inline JavaScript.
- **Persistence**: Cart may persist in browser memory or `localStorage` during the session.
- **Browser support**: Modern desktop and mobile browsers.
- **Files**:
  - `index.html`
  - `product-details.html`
  - `cart.html`
  - `checkout.html`
  - CSS file(s)
  - JavaScript file(s)
  - optional `data/products.json`

## 11. Acceptance Criteria
- `Products` page shows all 10 fruit products.
- `ProductDetails` page displays the correct product information.
- `ShoppingCart` page shows added products with quantity and line total.
- Users can update or remove items in the cart.
- `Checkout` page shows the full order summary and total.
- Left-side navigation works and collapses below 300px.
- Prototype works entirely without backend functionality.

## 12. Deliverables
- Static web app files implementing the requested pages.
- Sample fruit dataset with emoji icons.
- Basic CSS styling and page layout.
- Working add-to-cart, cart update, remove item, and checkout flow.
- A brief README or notes describing the app and how to open it.

## 13. Notes for GitHub Copilot Agent
- Use the exact page names: `Products`, `ProductDetails`, `ShoppingCart`, `Checkout`.
- Include a left-side navigation menu that collapses below 300px.
- Provide a dataset of 10 fruit products with emoji images.
- Do not implement backend, authentication, or payment processing.
- Ensure the app is a static HTML/CSS/JavaScript prototype.
- Keep styling simple but visually appealing.
- Use semantic markup and a responsive layout.
