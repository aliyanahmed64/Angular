import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../services/product.service';
import { ProductGridComponent } from '../../products/product-grid/product-grid.component';
import { Product } from '../../../models/product.model';
import { CartService } from '../../../services/cart.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-featured-products',
  standalone: true,
  imports: [CommonModule, ProductGridComponent],
  template: `
    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="text-3xl font-bold text-gray-800 mb-8">Featured Products</h2>
        @if (featuredProducts$ | async; as products) {
          @if (products.length > 0) {
            <app-product-grid 
              [products]="products"
              (addToCart)="onAddToCart($event)"
            ></app-product-grid>
          } @else {
            <div class="text-center py-12 text-gray-500">
              No featured products available at the moment.
            </div>
          }
        } @else {
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            @for (i of [1,2,3,4]; track i) {
              <div class="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
                <div class="h-64 bg-gray-300"></div>
                <div class="p-4 space-y-3">
                  <div class="h-4 bg-gray-300 rounded w-3/4"></div>
                  <div class="h-4 bg-gray-300 rounded w-1/2"></div>
                  <div class="h-6 bg-gray-300 rounded w-1/3"></div>
                </div>
              </div>
            }
          </div>
        }
      </div>
    </section>
  `
})
export class FeaturedProductsComponent {
  private productService = inject(ProductService);
  private cartService = inject(CartService);
  private toastService = inject(ToastService);

  featuredProducts$ = this.productService.getFeaturedProducts();

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product, 1);
    this.toastService.success(`${product.name} added to cart!`);
  }
}
