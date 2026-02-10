import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Order } from '../../../models/order.model';

@Component({
  selector: 'app-order-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="bg-white rounded-lg shadow-md p-6 text-left">
      <!-- Success Header -->
      <div class="text-center border-b pb-6 mb-6">
        <div class="text-green-500 text-6xl mb-4 flex justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-20 w-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 class="text-3xl font-bold text-gray-800 mb-2">Order Placed Successfully!</h2>
        <p class="text-gray-600">Order #{{ order.orderId }}</p>
      </div>

      <!-- Shipping Address -->
      <div class="mb-6">
        <h3 class="text-lg font-semibold text-gray-800 mb-3">Shipping Address</h3>
        <div class="text-gray-600">
          <p class="font-medium">{{ order.shippingAddress.fullName }}</p>
          <p>{{ order.shippingAddress.address }}</p>
          <p>{{ order.shippingAddress.city }}, {{ order.shippingAddress.state }} {{ order.shippingAddress.zipCode }}</p>
          <p>{{ order.shippingAddress.phone }}</p>
        </div>
      </div>

      <!-- Order Items -->
      <div class="mb-6">
        <h3 class="text-lg font-semibold text-gray-800 mb-3">Items Ordered</h3>
        <div class="space-y-3">
          @for (item of order.items; track item.productId) {
            <div class="flex items-center gap-4 py-2 border-b last:border-b-0">
              <img 
                [src]="item.image" 
                [alt]="item.name"
                class="w-16 h-16 object-cover rounded"
              />
              <div class="flex-1">
                <p class="font-medium text-gray-800">{{ item.name }}</p>
                <p class="text-sm text-gray-500">Qty: {{ item.quantity }}</p>
              </div>
              <span class="font-medium text-gray-800">
                \${{ (item.price * item.quantity).toFixed(2) }}
              </span>
            </div>
          }
        </div>
      </div>

      <!-- Order Totals -->
      <div class="border-t pt-6">
        <div class="space-y-2">
          <div class="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span>\${{ order.subtotal.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between text-gray-600">
            <span>Shipping</span>
            @if (order.shipping === 0) {
              <span class="text-green-600">FREE</span>
            } @else {
              <span>\${{ order.shipping.toFixed(2) }}</span>
            }
          </div>
          <div class="flex justify-between text-gray-600">
            <span>Tax</span>
            <span>\${{ order.tax.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between text-xl font-bold text-gray-800 pt-2">
            <span>Total</span>
            <span>\${{ order.total.toFixed(2) }}</span>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="mt-8 flex flex-col sm:flex-row gap-4">
        <a 
          routerLink="/products"
          class="flex-1 bg-blue-600 text-white text-center px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Continue Shopping
        </a>
        <a 
          routerLink="/products"
          class="flex-1 bg-gray-200 text-gray-800 text-center px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
        >
          View All Products
        </a>
      </div>
    </div>
  `
})
export class OrderDetailsComponent {
  @Input({ required: true }) order!: Order;
}
