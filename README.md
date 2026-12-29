# Roast & Ritual

Roast & Ritual is a responsive café storefront for an Indian specialty coffee roaster. Browse handcrafted drinks and fresh pastries, customize an order for pickup, and explore the brand's cafés and coffee-making craft.

## Features

- Browse and search a menu of coffee, non-coffee drinks, and desserts.
- Customize items by size, milk choice, and available add-ons.
- Add items to a shopping bag, change quantities, and review totals with GST.
- Keep the shopping bag and light/dark theme between visits using browser storage.
- Choose a café and pickup time in the simulated order checkout.
- Explore the brand story, café locations, table reservation flow, and contact FAQs.
- Responsive layouts with locally stored café and menu imagery.

## Tech Stack

- React 19
- React Router
- Vite
- Tailwind CSS 4
- Lucide React icons

## Run Locally

### Prerequisites

- [Bun](https://bun.sh/) installed

### Install and start

From the project root, run:

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Vite's development server is configured to listen on all network interfaces.

### Other commands

```bash
bun run build    # Create a production build in dist/
bun run preview  # Preview the production build locally
bun run lint     # Run the TypeScript compiler checks
```

## App Pages

| Route | Description |
| --- | --- |
| `/` | Home page and featured menu items |
| `/menu` | Searchable and filterable café menu |
| `/menu/:id` | Product details and customization |
| `/checkout` | Shopping bag and pickup checkout |
| `/about` | Brand story, sourcing, and roasting |
| `/locations` | Café information and table reservations |
| `/contact` | Inquiry form and FAQs |

Unknown routes redirect to the home page.

## Notes

This project is a front-end demonstration. Pickup orders, table reservations, and contact form submissions are simulated in the browser; they are not sent to a server, and checkout does not process payments. Menu, location, and other café content is defined locally in `src/data/menuData.js`.
