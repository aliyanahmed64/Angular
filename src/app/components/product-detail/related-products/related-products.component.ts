import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../models/product.model';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';
import { CartService } from '../../../services/cart.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-related-products',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  template: `
    @if (products.length > 0) {
      <section class="py-16 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4">
          <h2 class="text-3xl font-bold text-gray-800 mb-8">Related Products</h2>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            @for (product of products; track product.id) {
              <app-product-card 
                [product]="product"
                (addToCart)="onAddToCart($event)"
              ></app-product-card>
            }
          </div>
        </div>
      </section>
    }
  `
})
export class RelatedProductsComponent {
  @Input({ required: true }) products: Product[] = [];

  constructor(
    private cartService: CartService,
    private toastService: ToastService
  ) {}

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product, 1);
    this.toastService.success(`${product.name} added to cart!`);
  }
}
