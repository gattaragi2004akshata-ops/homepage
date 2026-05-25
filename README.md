# Retail Ordering Website

A modern Angular frontend for ordering Pizza, Cold Drinks, and Breads.

## Features

- **Responsive Design**: Mobile-friendly UI that works on desktop, tablet, and mobile devices
- **Product Browsing**: Browse products by category with search and filter functionality
- **Product Details**: View detailed product information with quantity selection
- **Shopping Cart**: Add products to cart with quantity management
- **Modern UI**: Built with Bootstrap 5 and custom CSS for a beautiful, modern interface

## Technologies Used

- **Angular 17**: Latest version of Angular framework
- **Bootstrap 5**: For responsive UI components
- **Angular HttpClient**: For API integration
- **Angular Routing**: For SPA navigation
- **Font Awesome**: For icons

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── navbar/          # Navigation bar component
│   │   ├── footer/          # Footer component
│   │   ├── product-card/   # Reusable product card component
│   │   └── product-list/    # Product listing component
│   ├── pages/
│   │   ├── home/            # Home page with hero and featured products
│   │   └── product-details/ # Individual product details page
│   ├── services/
│   │   ├── product.service.ts
│   │   └── category.service.ts
│   ├── models/
│   │   ├── product.model.ts
│   │   └── category.model.ts
│   ├── app-routing.module.ts
│   ├── app.module.ts
│   └── app.component.*
├── assets/
│   └── images/
├── index.html
├── main.ts
└── styles.css
```

## Installation

1. Install Node.js (version 18 or higher) if not already installed

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:4200`

## API Integration

The frontend is configured to connect to a backend API at `http://localhost:5000/api`

### API Endpoints Used

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:id` - Get products by category
- `GET /api/products/search?term=:term` - Search products
- `GET /api/categories` - Get all categories

## Components

### Navbar Component
- Sticky navigation bar
- Logo and navigation links
- Categories dropdown
- Search functionality
- Cart icon with item count
- Mobile responsive hamburger menu

### Footer Component
- Company information
- Quick links
- Contact details
- Social media icons
- Copyright section

### Product Card Component
- Product image with hover effects
- Product name, category, price, description
- Add to Cart button
- View Details button
- Responsive layout

### Home Component
- Hero section with banner
- Featured products section
- Categories section with cards
- Shop Now button

### Product List Component
- Search functionality
- Category filter dropdown
- Product cards grid layout
- Pagination
- Loading spinner
- Empty results message

### Product Details Component
- Large product image
- Product information
- Quantity selector
- Add to Cart button
- Back button
- Responsive layout (desktop: side-by-side, mobile: stacked)

## Models

### Product Model
```typescript
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  categoryId: number;
  categoryName: string;
  imageUrl: string;
}
```

### Category Model
```typescript
interface Category {
  id: number;
  name: string;
}
```

## Routing

- `/` - Redirects to `/home`
- `/home` - Home page
- `/products` - Product listing page
- `/products/:id` - Product details page

## Build for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- The project uses localStorage for cart management
- Images should be placed in `src/assets/images/`
- A placeholder image is configured for missing product images
- The API URL can be changed in the service files

## License

This project is for educational purposes.
