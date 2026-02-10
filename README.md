# ShopHub - Static eCommerce Website

A fully functional static eCommerce website built with Angular 18+ and Tailwind CSS. This is a frontend-only application with no backend - all data comes from a local JSON file and state is managed using LocalStorage.

## Features

### Core Functionality
- **Product Catalog**: Browse 26 products across 4 categories (Electronics, Home & Kitchen, Sports, Fashion)
- **Product Details**: View detailed product information with image gallery, specifications, and ratings
- **Shopping Cart**: Add/remove items, update quantities, cart persistence via LocalStorage
- **Checkout**: Complete checkout flow with shipping and billing forms
- **Order Confirmation**: View order details after successful purchase
- **Product Filtering**: Filter products by category and price range
- **Product Sorting**: Sort by price (low/high), name, and rating
- **Search/Category Browsing**: Browse products by category

### UI/UX Features
- **Responsive Design**: Mobile-first approach with breakpoints for all screen sizes
- **Modern UI**: Clean, professional design using Tailwind CSS
- **Toast Notifications**: Feedback for cart actions and checkout
- **Loading States**: Skeleton loaders while data loads
- **Star Ratings**: Visual rating display for products
- **Breadcrumb Navigation**: Easy navigation hierarchy
- **Sticky Header**: Always-visible navigation
- **Mobile Menu**: Hamburger menu for mobile devices

### Technical Features
- **Angular 18+**: Latest Angular with standalone components
- **TypeScript Strict Mode**: Full type safety
- **RxJS**: Reactive state management with BehaviorSubjects
- **LocalStorage**: Cart and order persistence
- **HttpClient**: Loading data from local JSON
- **Lazy Loading**: Route-based code splitting
- **OnPush Change Detection**: Performance optimization
- **Form Validation**: Reactive forms with validators

## Technology Stack

- **Framework**: Angular 18+
- **Styling**: Tailwind CSS
- **State Management**: RxJS + LocalStorage
- **Routing**: Angular Router with lazy loading
- **HTTP**: Angular HttpClient
- **Forms**: Angular Reactive Forms
- **Language**: TypeScript (strict mode)

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── shared/
│   │   │   ├── header/
│   │   │   ├── navbar/
│   │   │   ├── footer/
│   │   │   ├── cart-icon/
│   │   │   ├── product-card/
│   │   │   ├── star-rating/
│   │   │   ├── breadcrumb/
│   │   │   └── toast/
│   │   ├── home/
│   │   │   ├── home-page/
│   │   │   ├── hero-banner/
│   │   │   ├── featured-products/
│   │   │   └── category-grid/
│   │   ├── products/
│   │   │   ├── products-page/
│   │   │   ├── product-filter/
│   │   │   ├── product-sort/
│   │   │   └── product-grid/
│   │   ├── product-detail/
│   │   │   ├── product-detail-page/
│   │   │   ├── product-image-gallery/
│   │   │   ├── product-info/
│   │   │   ├── add-to-cart/
│   │   │   └── related-products/
│   │   ├── cart/
│   │   │   ├── cart-page/
│   │   │   ├── cart-item/
│   │   │   ├── cart-summary/
│   │   │   └── empty-cart/
│   │   ├── checkout/
│   │   │   ├── checkout-page/
│   │   │   ├── checkout-form/
│   │   │   ├── shipping-form/
│   │   │   ├── billing-form/
│   │   │   └── order-summary/
│   │   └── order-confirmation/
│   │       ├── order-confirmation-page/
│   │       └── order-details/
│   ├── services/
│   │   ├── product.service.ts
│   │   ├── cart.service.ts
│   │   ├── order.service.ts
│   │   └── toast.service.ts
│   ├── models/
│   │   ├── product.model.ts
│   │   ├── cart-item.model.ts
│   │   ├── order.model.ts
│   │   └── index.ts
│   ├── app.routes.ts
│   ├── app.config.ts
│   └── app.component.ts
├── assets/
│   └── data/
│       └── products.json
└── styles.css
```

## Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm 9+
- Angular CLI 18+

### Installation

1. Clone or navigate to the project directory:
```bash
cd ecommerce
```

2. Install dependencies:
```bash
npm install
```

3. Install Tailwind CSS (if not already installed):
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init
```

4. Start the development server:
```bash
ng serve
```

5. Open your browser and navigate to:
```
http://localhost:4200
```

### Building for Production

```bash
ng build
```

The production-ready files will be in the `dist/` directory.

## Available Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | HomePageComponent | Landing page with hero, categories, and featured products |
| `/products` | ProductsPageComponent | Product catalog with filtering and sorting |
| `/products/:id` | ProductDetailPageComponent | Single product details |
| `/cart` | CartPageComponent | Shopping cart |
| `/checkout` | CheckoutPageComponent | Checkout form |
| `/order-success` | OrderConfirmationPageComponent | Order confirmation |

## Data Model

### Product
- id, name, slug, description, longDescription
- price, compareAtPrice (for discounts)
- category, subcategory, brand, sku
- inStock, stockQuantity
- featured, rating, reviewCount
- images[], thumbnail
- specifications (key-value pairs)
- tags[]

### CartItem
- productId, name, price, quantity, image, maxStock

### Order
- orderId, orderDate, items[], status
- shippingAddress, billingAddress
- subtotal, shipping, tax, total

## Services

### ProductService
- `getAllProducts()`: Load all products from JSON
- `getProductById(id)`: Get single product
- `getProductsByCategory(category)`: Filter by category
- `getFeaturedProducts()`: Get featured items
- `getRelatedProducts(id, category)`: Get related products
- `getCategories()`: Get all categories

### CartService
- `addToCart(product, quantity)`: Add item to cart
- `updateQuantity(productId, quantity)`: Update item quantity
- `removeFromCart(productId)`: Remove item from cart
- `clearCart()`: Empty the cart
- `cartItems$`: Observable of cart items
- `cartCount$`: Observable of total items count
- `cartTotal$`: Observable of cart total
- Data persisted to localStorage

### OrderService
- `placeOrder(order)`: Save order to localStorage
- `getLatestOrder()`: Get most recent order
- `getOrderHistory()`: Get all orders
- `generateOrderId()`: Create unique order ID

## Customization

### Adding New Products
Edit `src/assets/data/products.json` to add or modify products. Follow the existing product structure.

### Styling
- Tailwind configuration: `tailwind.config.js`
- Global styles: `src/styles.css`
- Component styles: Inline in each component

### Categories
Categories are defined in the `categories` array in `products.json`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License

## Author

Created as a demonstration of Angular 18+ best practices with Tailwind CSS for building modern eCommerce applications.
