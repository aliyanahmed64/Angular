import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart-summary',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="bg-gray-50 rounded-lg p-6 sticky top-24">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Order Summary</h3>
      
      <div class="space-y-3 mb-6">
        <div class="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>\${{ subtotal.toFixed(2) }}</span>
        </div>
        <div class="flex justify-between text-gray-600">
          <span>Shipping</span>
          @if (shipping === 0) {
            <span class="text-green-600">FREE</span>
          } @else {
            <span>\${{ shipping.toFixed(2) }}</span>
          }
        </div>
        <div class="flex justify-between text-gray-600">
          <span>Tax (10%)</span>
          <span>\${{ tax.toFixed(2) }}</span>
        </div>
        <div class="border-t pt-3">
          <div class="flex justify-between text-xl font-bold text-gray-800">
            <span>Total</span>
            <span>\${{ total.toFixed(2) }}</span>
          </div>
        </div>
      </div>

      @if (subtotal > 0 && subtotal < 100) {
        <div class="bg-blue-50 text-blue-700 text-sm p-3 rounded-lg mb-6">
          Add \${{ (100 - subtotal).toFixed(2) }} more for FREE shipping!
        </div>
      }

      <button 
        (click)="onCheckout()"
        [disabled]="subtotal === 0"
        class="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        Proceed to Checkout
      </button>

      <a 
        routerLink="/products"
        class="block text-center text-gray-600 hover:text-blue-600 mt-4 text-sm transition-colors"
      >
        Continue Shopping
      </a>
    </div>
  `
})
export class CartSummaryComponent {
  @Input() subtotal: number = 0;
  @Input() shipping: number = 0;
  @Input() tax: number = 0;
  @Input() total: number = 0;
  @Output() checkout = new EventEmitter<void>();

  onCheckout(): void {
    this.checkout.emit();
  }
}
