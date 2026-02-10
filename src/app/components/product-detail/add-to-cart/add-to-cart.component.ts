import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-add-to-cart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-4">
      <!-- Quantity Selector -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
        <div class="flex items-center gap-4">
          <div class="flex items-center border border-gray-300 rounded-lg">
            <button 
              (click)="decreaseQuantity()"
              [disabled]="quantity() <= 1"
              class="px-4 py-2 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              -
            </button>
            <input 
              type="number"
              [value]="quantity()"
              (change)="onQuantityChange($event)"
              min="1"
              [max]="maxStock"
              class="w-16 text-center border-x border-gray-300 py-2 focus:outline-none"
            />
            <button 
              (click)="increaseQuantity()"
              [disabled]="quantity() >= maxStock"
              class="px-4 py-2 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              +
            </button>
          </div>
          <span class="text-sm text-gray-500">
            @if (maxStock > 0) {
              {{ maxStock }} in stock
            } @else {
              Out of stock
            }
          </span>
        </div>
      </div>

      <!-- Add to Cart Button -->
      <button 
        (click)="onAddToCart()"
        [disabled]="!isInStock || maxStock === 0"
        class="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        Add to Cart
      </button>

      <!-- Stock Warning -->
      @if (quantity() >= maxStock && maxStock > 0) {
        <p class="text-sm text-orange-600 text-center">
          Maximum stock reached
        </p>
      }
    </div>
  `
})
export class AddToCartComponent {
  @Input({ required: true }) product!: Product;
  @Output() addToCart = new EventEmitter<{ product: Product; quantity: number }>();

  quantity = signal(1);

  get maxStock(): number {
    return this.product?.stockQuantity || 0;
  }

  get isInStock(): boolean {
    return this.product?.inStock && this.product?.stockQuantity > 0;
  }

  decreaseQuantity(): void {
    if (this.quantity() > 1) {
      this.quantity.update(q => q - 1);
    }
  }

  increaseQuantity(): void {
    if (this.quantity() < this.maxStock) {
      this.quantity.update(q => q + 1);
    }
  }

  onQuantityChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = parseInt(input.value, 10);
    
    if (isNaN(value) || value < 1) {
      value = 1;
    } else if (value > this.maxStock) {
      value = this.maxStock;
    }
    
    this.quantity.set(value);
  }

  onAddToCart(): void {
    if (this.isInStock && this.maxStock > 0) {
      this.addToCart.emit({
        product: this.product,
        quantity: this.quantity()
      });
    }
  }
}
