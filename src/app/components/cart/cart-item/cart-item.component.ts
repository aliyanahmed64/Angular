import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartItem } from '../../../models/cart-item.model';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-cart-item',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="flex items-center gap-4 border-b py-4 last:border-b-0">
      <!-- Product Image -->
      <a [routerLink]="['/products', cartItem.productId]" class="flex-shrink-0">
        <img 
          [src]="cartItem.image" 
          [alt]="cartItem.name"
          class="w-24 h-24 object-cover rounded-lg"
        />
      </a>

      <!-- Product Info -->
      <div class="flex-1 min-w-0">
        <a [routerLink]="['/products', cartItem.productId]">
          <h3 class="text-lg font-semibold text-gray-800 hover:text-blue-600 truncate">
            {{ cartItem.name }}
          </h3>
        </a>
        <p class="text-gray-500 text-sm mt-1">Unit Price: \${{ cartItem.price.toFixed(2) }}</p>
        
        <!-- Quantity Controls -->
        <div class="flex items-center gap-2 mt-3">
          <div class="flex items-center border border-gray-300 rounded-lg">
            <button 
              (click)="decreaseQuantity()"
              [disabled]="cartItem.quantity <= 1"
              class="px-3 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              -
            </button>
            <input 
              type="number"
              [value]="cartItem.quantity"
              (change)="onQuantityChange($event)"
              min="1"
              [max]="cartItem.maxStock"
              class="w-12 text-center border-x border-gray-300 py-1 focus:outline-none text-sm"
            />
            <button 
              (click)="increaseQuantity()"
              [disabled]="cartItem.quantity >= cartItem.maxStock"
              class="px-3 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <!-- Subtotal & Actions -->
      <div class="flex flex-col items-end gap-2">
        <span class="text-xl font-bold text-gray-800">
          \${{ (cartItem.price * cartItem.quantity).toFixed(2) }}
        </span>
        <button 
          (click)="removeItem()"
          class="text-red-600 hover:text-red-800 text-sm font-medium transition-colors"
        >
          Remove
        </button>
      </div>
    </div>
  `
})
export class CartItemComponent {
  @Input({ required: true }) cartItem!: CartItem;
  @Output() quantityChange = new EventEmitter<number>();
  @Output() remove = new EventEmitter<void>();

  constructor(private cartService: CartService) {}

  decreaseQuantity(): void {
    if (this.cartItem.quantity > 1) {
      this.cartService.updateQuantity(this.cartItem.productId, this.cartItem.quantity - 1);
    }
  }

  increaseQuantity(): void {
    if (this.cartItem.quantity < this.cartItem.maxStock) {
      this.cartService.updateQuantity(this.cartItem.productId, this.cartItem.quantity + 1);
    }
  }

  onQuantityChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = parseInt(input.value, 10);
    
    if (isNaN(value) || value < 1) {
      value = 1;
    } else if (value > this.cartItem.maxStock) {
      value = this.cartItem.maxStock;
    }
    
    this.cartService.updateQuantity(this.cartItem.productId, value);
  }

  removeItem(): void {
    this.cartService.removeFromCart(this.cartItem.productId);
  }
}
