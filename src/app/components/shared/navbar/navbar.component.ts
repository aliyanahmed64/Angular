import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartIconComponent } from '../cart-icon/cart-icon.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, CartIconComponent],
  template: `
    <nav class="bg-white shadow-md sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <a routerLink="/" class="flex items-center">
            <span class="text-2xl font-bold text-blue-600">ShopHub</span>
          </a>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center space-x-8">
            <a 
              routerLink="/" 
              routerLinkActive="text-blue-600" 
              [routerLinkActiveOptions]="{exact: true}"
              class="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Home
            </a>
            <a 
              routerLink="/products" 
              routerLinkActive="text-blue-600"
              class="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Products
            </a>
          </div>

          <!-- Right Side -->
          <div class="flex items-center space-x-4">
            <app-cart-icon></app-cart-icon>
            
            <!-- Mobile Menu Button -->
            <button 
              (click)="toggleMobileMenu()"
              class="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                @if (mobileMenuOpen()) {
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                } @else {
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile Menu -->
        @if (mobileMenuOpen()) {
          <div class="md:hidden py-4 border-t">
            <a 
              routerLink="/" 
              routerLinkActive="text-blue-600" 
              [routerLinkActiveOptions]="{exact: true}"
              class="block py-2 text-gray-700 hover:text-blue-600 font-medium"
              (click)="closeMobileMenu()"
            >
              Home
            </a>
            <a 
              routerLink="/products" 
              routerLinkActive="text-blue-600"
              class="block py-2 text-gray-700 hover:text-blue-600 font-medium"
              (click)="closeMobileMenu()"
            >
              Products
            </a>
          </div>
        }
      </div>
    </nav>
  `
})
export class NavbarComponent {
  mobileMenuOpen = signal(false);

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update(value => !value);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
