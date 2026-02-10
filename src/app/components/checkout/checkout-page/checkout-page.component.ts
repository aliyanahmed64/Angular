import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { CartService } from '../../../services/cart.service';
import { OrderService } from '../../../services/order.service';
import { ToastService } from '../../../services/toast.service';
import { CheckoutFormComponent } from '../checkout-form/checkout-form.component';
import { BreadcrumbComponent, BreadcrumbItem } from '../../shared/breadcrumb/breadcrumb.component';
import { ShippingAddress, BillingAddress, OrderItem, Order } from '../../../models/order.model';
import { CartItem } from '../../../models/cart-item.model';

@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CheckoutFormComponent, BreadcrumbComponent],
  template: `
    <div class="min-h-screen bg-gray-50 py-8">
      <div class="max-w-7xl mx-auto px-4">
        <app-breadcrumb [items]="breadcrumbItems"></app-breadcrumb>

        <h1 class="text-3xl font-bold text-gray-800 mb-8">Checkout</h1>

        @if (cartItems().length === 0 && !orderPlaced) {
          <div class="text-center py-16">
            <h2 class="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
            <p class="text-gray-600 mb-8">Add some products to your cart before checking out.</p>
            <button 
              (click)="goToProducts()"
              class="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Browse Products
            </button>
          </div>
        } @else {
          <app-checkout-form 
            [cartItems]="cartItems()"
            [subtotal]="totals().subtotal"
            [shipping]="totals().shipping"
            [tax]="totals().tax"
            [total]="totals().total"
            (placeOrder)="onPlaceOrder($event)"
          ></app-checkout-form>
        }
      </div>
    </div>
  `
})
export class CheckoutPageComponent {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cartService = inject(CartService);
  private orderService = inject(OrderService);
  private toastService = inject(ToastService);

  cartItems = computed(() => this.cartService.getCartItems());
  orderPlaced = false;

  totals = computed(() => this.cartService.calculateTotals());

  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Home', route: '/' },
    { label: 'Cart', route: '/cart' },
    { label: 'Checkout' }
  ];

  goToProducts(): void {
    this.router.navigate(['/products']);
  }

  onPlaceOrder(form: FormGroup): void {
    const shippingGroup = form.get('shippingAddress') as FormGroup;
    const billingGroup = form.get('billingAddress') as FormGroup;
    const currentCartItems = this.cartItems();

    const shippingAddress: ShippingAddress = {
      fullName: shippingGroup.value.fullName,
      email: shippingGroup.value.email,
      phone: shippingGroup.value.phone,
      address: shippingGroup.value.address,
      city: shippingGroup.value.city,
      state: shippingGroup.value.state,
      zipCode: shippingGroup.value.zipCode
    };

    const billingAddress: BillingAddress = {
      fullName: billingGroup.value.fullName || shippingGroup.value.fullName,
      email: billingGroup.value.email || shippingGroup.value.email,
      phone: billingGroup.value.phone || shippingGroup.value.phone,
      address: billingGroup.value.address || shippingGroup.value.address,
      city: billingGroup.value.city || shippingGroup.value.city,
      state: billingGroup.value.state || shippingGroup.value.state,
      zipCode: billingGroup.value.zipCode || shippingGroup.value.zipCode,
      sameAsShipping: form.value.billingAddress.sameAsShipping || false
    };

    const items: OrderItem[] = currentCartItems.map((item: CartItem) => ({
      productId: item.productId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image
    }));

    const totals = this.totals();

    const order: Order = {
      orderId: this.orderService.generateOrderId(),
      orderDate: new Date(),
      items,
      shippingAddress,
      billingAddress,
      subtotal: totals.subtotal,
      shipping: totals.shipping,
      tax: totals.tax,
      total: totals.total,
      status: 'pending'
    };

    this.orderService.placeOrder(order);
    this.cartService.clearCart();
    this.orderPlaced = true;

    this.toastService.success('Order placed successfully!');
    this.router.navigate(['/order-success'], { queryParams: { orderId: order.orderId } });
  }
}
