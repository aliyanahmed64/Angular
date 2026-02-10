import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <footer class="bg-gray-800 text-white py-12">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <!-- Brand -->
          <div class="col-span-1 md:col-span-2">
            <h3 class="text-2xl font-bold text-blue-400 mb-4">ShopHub</h3>
            <p class="text-gray-400 mb-4">
              Your one-stop shop for premium products across electronics, home & kitchen, sports, fashion, and books. Quality guaranteed with fast shipping.
            </p>
          </div>

          <!-- Quick Links -->
          <div>
            <h4 class="text-lg font-semibold mb-4">Quick Links</h4>
            <ul class="space-y-2">
              <li><a routerLink="/" class="text-gray-400 hover:text-white transition-colors">Home</a></li>
              <li><a routerLink="/products" class="text-gray-400 hover:text-white transition-colors">Products</a></li>
              <li><a routerLink="/cart" class="text-gray-400 hover:text-white transition-colors">Cart</a></li>
            </ul>
          </div>

          <!-- Categories -->
          <div>
            <h4 class="text-lg font-semibold mb-4">Categories</h4>
            <ul class="space-y-2">
              <li><a routerLink="/products" class="text-gray-400 hover:text-white transition-colors">Electronics</a></li>
              <li><a routerLink="/products" class="text-gray-400 hover:text-white transition-colors">Home & Kitchen</a></li>
              <li><a routerLink="/products" class="text-gray-400 hover:text-white transition-colors">Sports</a></li>
              <li><a routerLink="/products" class="text-gray-400 hover:text-white transition-colors">Fashion</a></li>
            </ul>
          </div>
        </div>

        <!-- Bottom Bar -->
        <div class="border-t border-gray-700 mt-8 pt-8 text-center">
          <p class="text-gray-400">
            &copy; {{ currentYear }} ShopHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
