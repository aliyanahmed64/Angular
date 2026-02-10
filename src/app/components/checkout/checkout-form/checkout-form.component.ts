import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ShippingFormComponent } from '../shipping-form/shipping-form.component';
import { BillingFormComponent } from '../billing-form/billing-form.component';
import { OrderSummaryComponent } from '../order-summary/order-summary.component';
import { CartItem } from '../../../models/cart-item.model';

@Component({
  selector: 'app-checkout-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ShippingFormComponent,
    BillingFormComponent,
    OrderSummaryComponent
  ],
  template: `
    <form [formGroup]="checkoutForm" (ngSubmit)="onSubmit()">
      <div class="grid lg:grid-cols-3 gap-8">
        <!-- Form Section -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Shipping Address -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <app-shipping-form [parentForm]="shippingGroup"></app-shipping-form>
          </div>

          <!-- Billing Address -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <app-billing-form [parentForm]="billingGroup"></app-billing-form>
          </div>

          <!-- Payment Information -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <h3 class="text-lg font-semibold text-gray-800 mb-4">Payment Information</h3>
            <p class="text-gray-500 text-sm mb-4">
              This is a demo checkout. No actual payment will be processed.
            </p>
            
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                <input 
                  type="text"
                  formControlName="cardNumber"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
                  placeholder="4242 4242 4242 4242"
                />
              </div>
              
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                  <input 
                    type="text"
                    formControlName="expiryDate"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
                    placeholder="MM/YY"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                  <input 
                    type="text"
                    formControlName="cvv"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
                    placeholder="123"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="lg:col-span-1">
          <app-order-summary 
            [cartItems]="cartItems"
            [subtotal]="subtotal"
            [shipping]="shipping"
            [tax]="tax"
            [total]="total"
          ></app-order-summary>

          <!-- Place Order Button -->
          <button 
            type="submit"
            [disabled]="checkoutForm.invalid"
            class="w-full bg-green-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed mt-4 flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
            Place Order
          </button>
        </div>
      </div>
    </form>
  `
})
export class CheckoutFormComponent {
  @Input({ required: true }) cartItems: CartItem[] = [];
  @Input() subtotal: number = 0;
  @Input() shipping: number = 0;
  @Input() tax: number = 0;
  @Input() total: number = 0;
  @Output() placeOrder = new EventEmitter<FormGroup>();

  checkoutForm: FormGroup;
  shippingGroup: FormGroup;
  billingGroup: FormGroup;

  constructor(private fb: FormBuilder) {
    this.shippingGroup = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zipCode: ['', Validators.required]
    });

    this.billingGroup = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zipCode: ['', Validators.required]
    });

    this.checkoutForm = this.fb.group({
      shippingAddress: this.shippingGroup,
      billingAddress: this.billingGroup,
      cardNumber: [''],
      expiryDate: [''],
      cvv: ['']
    });
  }

  onSubmit(): void {
    if (this.checkoutForm.valid) {
      this.placeOrder.emit(this.checkoutForm);
    } else {
      this.checkoutForm.markAllAsTouched();
    }
  }
}
