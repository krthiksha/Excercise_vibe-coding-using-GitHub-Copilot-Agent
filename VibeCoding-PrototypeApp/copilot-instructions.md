# Copilot Instructions for Fruit Cart Prototype

## Updated Responsive Navigation Requirements
- Use a left-side navigation bar for all device sizes.
- The nav bar should remain on the left side in both expanded and collapsed modes.
- Change the collapse breakpoint from `300px` to `600px`.
- At widths `<= 600px`, collapse the sidebar into a compact left column.
- In collapsed mode, hide the text labels and display only the nav emojis.
- Ensure each collapsed nav item is horizontally centered inside the sidebar.

## Navigation Page Icons
- Products: 🍎
- ProductDetails: 📝
- ShoppingCart: 🛒
- Checkout: ✅

## UI/UX Improvements Implemented
- Replaced all `alert()` popups with an in-app toast notification banner.
- Added a confirmation/thank you message after processing an order.
- Added a cart item count badge in the nav bar that updates dynamically.
- Kept the sidebar visible on smaller screens by removing the top-navigation behavior.

## Implementation Notes
- The app now uses a `toast-banner` element on each page for success/warning messages.
- The responsive breakpoint for sidebar collapse is now `600px`.
- The navigation sidebar remains on the left and does not shift to top navigation.
- Collapsed nav items show centered emoji-only icons.

## Missing Requirements / UX Opportunities
- The app does not currently support product search, filtering, or sorting.
- The `ProductDetails` nav item is a static link and always opens the default `apple` product; a better UX would preserve the last selected product or remove the static details shortcut.
- The app uses emoji icons only; adding a small fruit thumbnail or product image would improve the browsing experience.
- The checkout flow could be enhanced with an order summary page showing billing-like details, even if no real transaction occurs.
- A clearer empty-cart state with direct action buttons (e.g. "Continue shopping") would improve usability.

## Product Requirement Review
- The core browsing, details, cart, and checkout flows are implemented.
- The feature set now includes product listing, product details, quantity adjustment, cart review, checkout summary, and order confirmation.
- The nav bar behavior has been updated to meet the new 600px collapsed breakpoint requirement.
- The app is still a static HTML/CSS/JavaScript prototype with no backend.
