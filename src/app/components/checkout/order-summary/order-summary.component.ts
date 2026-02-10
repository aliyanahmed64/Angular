import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartItem } from '../../../models/cart-item.model';

@Component({
  selector: 'app-order-summary',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-gray-50 rounded-lg p-6 sticky top-24">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Order Summary</h3>
      
      <!-- Cart Items -->
      <div class="max-h-64 overflow-y-auto mb-4">
        @for (item of cartItems; track item.productId) {
          <div class="flex items-center gap-3 py-2 border-b last:border-b-0">
            <img 
              [src]="item.image" 
              [alt]="item.name"
              class="w-12 h-12 object-cover rounded"
            />
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-800 truncate">{{ item.name }}</p>
              <p class="text-xs text-gray-500">Qty: {{ item.quantity }}</p>
            </div>
            <span class="text-sm font-medium text-gray-800">
              \${{ (item.price * item.quantity).toFixed(2) }}
            </span>
          </div>
        }
      </div>

      <!-- Totals -->
      <div class="space-y-2 border-t pt-4">
        <div class="flex justify-between text-gray-600 text-sm">
          <span>Subtotal</span>
          <span>\${{ subtotal.toFixed(2) }}</span>
        </div>
        <div class="flex justify-between text-gray-600 text-sm">
          <span>Shipping</span>
          @if (shipping === 0) {
            <span class="text-green-600">FREE</span>
          } @else {
            <span>\${{ shipping.toFixed(2) }}</span>
          }
        </div>
        <div class="flex justify-between text-gray-600 text-sm">
          <span>Tax (10%)</span>
          <span>\${{ tax.toFixed(2) }}</span>
        </div>
        <div class="flex justify-between text-xl font-bold text-gray-800 pt-2">
          <span>Total</span>
          <span>\${{ total.toFixed(2) }}</span>
        </div>
      </div>
    </div>
  `
})
export class OrderSummaryComponent {
  @Input() cartItems: CartItem[] = [];
  @Input() subtotal: number = 0;
  @Input() shipping: number = 0;
  @Input() tax: number = 0;
  @Input() total: number = 0;
}
