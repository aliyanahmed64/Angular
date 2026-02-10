import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../../services/cart.service';
import { CartItem } from '../../../models/cart-item.model';
import { CartItemComponent } from '../cart-item/cart-item.component';
import { CartSummaryComponent } from '../cart-summary/cart-summary.component';
import { EmptyCartComponent } from '../empty-cart/empty-cart.component';
import { BreadcrumbComponent, BreadcrumbItem } from '../../shared/breadcrumb/breadcrumb.component';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [
    CommonModule,
    CartItemComponent,
    CartSummaryComponent,
    EmptyCartComponent,
    BreadcrumbComponent
  ],
  template: `
    <div class="min-h-screen bg-gray-50 py-8">
      <div class="max-w-7xl mx-auto px-4">
        <app-breadcrumb [items]="breadcrumbItems"></app-breadcrumb>

        <h1 class="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>

        @if ((cartItems$ | async)?.length === 0) {
          <app-empty-cart></app-empty-cart>
        } @else {
          <div class="grid lg:grid-cols-3 gap-8">
            <!-- Cart Items -->
            <div class="lg:col-span-2">
              <div class="bg-white rounded-lg shadow-md p-6">
                @for (item of cartItems$ | async; track item.productId) {
                  <app-cart-item 
                    [cartItem]="item"
                  ></app-cart-item>
                }
              </div>
            </div>

            <!-- Order Summary -->
            <div class="lg:col-span-1">
              <app-cart-summary 
                [subtotal]="(subtotal$ | async) || 0"
                [shipping]="(shipping$ | async) || 0"
                [tax]="(tax$ | async) || 0"
                [total]="(total$ | async) || 0"
                (checkout)="onCheckout()"
              ></app-cart-summary>
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class CartPageComponent {
  private router = inject(Router);
  private cartService = inject(CartService);

  cartItems$: Observable<CartItem[]> = this.cartService.cartItems$;
  cartTotal$: Observable<number> = this.cartService.cartTotal$;

  subtotal$ = this.cartTotal$;
  shipping$ = new Observable<number>();
  tax$ = new Observable<number>();
  total$ = new Observable<number>();

  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Home', route: '/' },
    { label: 'Cart' }
  ];

  constructor() {
    const totals = this.cartService.calculateTotals();
    this.shipping$ = new Observable(subscriber => subscriber.next(totals.shipping));
    this.tax$ = new Observable(subscriber => subscriber.next(totals.tax));
    this.total$ = new Observable(subscriber => subscriber.next(totals.total));
  }

  onCheckout(): void {
    this.router.navigate(['/checkout']);
  }
}
