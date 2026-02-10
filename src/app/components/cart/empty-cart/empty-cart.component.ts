import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-empty-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="text-center py-16">
      <div class="text-gray-300 mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-24 w-24 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      </div>
      <h2 class="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
      <p class="text-gray-600 mb-8 max-w-md mx-auto">
        Looks like you haven't added any products to your cart yet. Start shopping to fill it up!
      </p>
      <a 
        routerLink="/products"
        class="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
      >
        Start Shopping
      </a>
    </div>
  `
})
export class EmptyCartComponent {}
