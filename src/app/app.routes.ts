import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/home/home-page/home-page.component').then(m => m.HomePageComponent)
  },
  {
    path: 'products',
    loadComponent: () => import('./components/products/products-page/products-page.component').then(m => m.ProductsPageComponent)
  },
  {
    path: 'products/:id',
    loadComponent: () => import('./components/product-detail/product-detail-page/product-detail-page.component').then(m => m.ProductDetailPageComponent)
  },
  {
    path: 'cart',
    loadComponent: () => import('./components/cart/cart-page/cart-page.component').then(m => m.CartPageComponent)
  },
  {
    path: 'checkout',
    loadComponent: () => import('./components/checkout/checkout-page/checkout-page.component').then(m => m.CheckoutPageComponent)
  },
  {
    path: 'order-success',
    loadComponent: () => import('./components/order-confirmation/order-confirmation-page/order-confirmation-page.component').then(m => m.OrderConfirmationPageComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
