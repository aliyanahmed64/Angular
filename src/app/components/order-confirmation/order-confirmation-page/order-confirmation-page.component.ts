import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from '../../../services/order.service';
import { Order } from '../../../models/order.model';
import { OrderDetailsComponent } from '../order-details/order-details.component';

@Component({
  selector: 'app-order-confirmation-page',
  standalone: true,
  imports: [CommonModule, OrderDetailsComponent],
  template: `
    <div class="min-h-screen bg-gray-50 py-12">
      <div class="max-w-2xl mx-auto px-4">
        @if (loading()) {
          <div class="text-center py-16">
            <div class="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p class="text-gray-600">Loading order details...</p>
          </div>
        } @else if (order(); as o) {
          <div class="text-center mb-8">
            <div class="text-green-500 mb-4 flex justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 class="text-3xl font-bold text-gray-800 mb-2">Thank You for Your Order!</h1>
            <p class="text-gray-600">
              A confirmation email has been sent to <span class="font-medium">{{ o.shippingAddress.email }}</span>
            </p>
          </div>

          <app-order-details [order]="o"></app-order-details>
        } @else {
          <div class="text-center py-16">
            <div class="text-gray-400 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-gray-800 mb-4">Order Not Found</h2>
            <p class="text-gray-600 mb-8">
              We couldn't find the order you're looking for. It may have been removed or the order ID is incorrect.
            </p>
          </div>
        }
      </div>
    </div>
  `
})
export class OrderConfirmationPageComponent {
  private route = inject(ActivatedRoute);
  private orderService = inject(OrderService);

  order = signal<Order | null>(null);
  loading = signal(true);

  constructor() {
    this.route.queryParams.subscribe(params => {
      const orderId = params['orderId'];
      if (orderId) {
        this.loadOrder(orderId);
      } else {
        // Try to get the latest order
        const latestOrder = this.orderService.getLatestOrder();
        if (latestOrder) {
          this.order.set(latestOrder);
        }
        this.loading.set(false);
      }
    });
  }

  private loadOrder(orderId: string): void {
    const foundOrder = this.orderService.getOrderById(orderId);
    if (foundOrder) {
      this.order.set(foundOrder);
    }
    this.loading.set(false);
  }
}
