import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-shipping-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div [formGroup]="parentForm" class="space-y-4">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Shipping Address</h3>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="md:col-span-2">
          <label class="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
          <input 
            type="text"
            formControlName="fullName"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
            placeholder="John Doe"
          />
          @if (parentForm.get('fullName')?.invalid && parentForm.get('fullName')?.touched) {
            <p class="text-red-500 text-sm mt-1">This field is required</p>
          }
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email *</label>
          <input 
            type="email"
            formControlName="email"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
            placeholder="john@example.com"
          />
          @if (parentForm.get('email')?.invalid && parentForm.get('email')?.touched) {
            <p class="text-red-500 text-sm mt-1">Please enter a valid email</p>
          }
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
          <input 
            type="tel"
            formControlName="phone"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
            placeholder="+1 (555) 123-4567"
          />
          @if (parentForm.get('phone')?.invalid && parentForm.get('phone')?.touched) {
            <p class="text-red-500 text-sm mt-1">This field is required</p>
          }
        </div>

        <div class="md:col-span-2">
          <label class="block text-sm font-medium text-gray-700 mb-1">Address *</label>
          <input 
            type="text"
            formControlName="address"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
            placeholder="123 Main Street"
          />
          @if (parentForm.get('address')?.invalid && parentForm.get('address')?.touched) {
            <p class="text-red-500 text-sm mt-1">This field is required</p>
          }
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">City *</label>
          <input 
            type="text"
            formControlName="city"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
            placeholder="New York"
          />
          @if (parentForm.get('city')?.invalid && parentForm.get('city')?.touched) {
            <p class="text-red-500 text-sm mt-1">This field is required</p>
          }
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">State/Province *</label>
          <input 
            type="text"
            formControlName="state"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
            placeholder="NY"
          />
          @if (parentForm.get('state')?.invalid && parentForm.get('state')?.touched) {
            <p class="text-red-500 text-sm mt-1">This field is required</p>
          }
        </div>

        <div class="md:col-span-2">
          <label class="block text-sm font-medium text-gray-700 mb-1">ZIP/Postal Code *</label>
          <input 
            type="text"
            formControlName="zipCode"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
            placeholder="10001"
          />
          @if (parentForm.get('zipCode')?.invalid && parentForm.get('zipCode')?.touched) {
            <p class="text-red-500 text-sm mt-1">This field is required</p>
          }
        </div>
      </div>
    </div>
  `
})
export class ShippingFormComponent {
  @Input({ required: true }) parentForm!: FormGroup;
}
