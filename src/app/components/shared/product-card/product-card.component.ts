import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../../models/product.model';
import { StarRatingComponent } from '../star-rating/star-rating.component';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink, StarRatingComponent],
  template: `
    <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <a [routerLink]="['/products', product.id]" class="block">
        <div class="relative">
          <img 
            [src]="product.thumbnail" 
            [alt]="product.name"
            class="w-full h-64 object-cover"
            loading="lazy"
          />
          @if (product.compareAtPrice && product.compareAtPrice > product.price) {
            <span class="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              -{{ getDiscountPercentage() }}%
            </span>
          }
          @if (!product.inStock || product.stockQuantity === 0) {
            <div class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span class="bg-gray-800 text-white px-4 py-2 rounded-lg font-semibold">Out of Stock</span>
            </div>
          }
        </div>
      </a>
      
      <div class="p-4">
        <a [routerLink]="['/products', product.id]">
          <h3 class="text-lg font-semibold text-gray-800 hover:text-blue-600 truncate">{{ product.name }}</h3>
        </a>
        
        <div class="mt-2">
          <app-star-rating 
            [rating]="product.rating" 
            [reviewCount]="product.reviewCount"
          ></app-star-rating>
        </div>
        
        <div class="mt-3 flex items-center gap-2">
          <span class="text-2xl font-bold text-blue-600">\${{ product.price.toFixed(2) }}</span>
          @if (product.compareAtPrice && product.compareAtPrice > product.price) {
            <span class="text-gray-400 line-through text-sm">\${{ product.compareAtPrice.toFixed(2) }}</span>
          }
        </div>
        
        <div class="mt-4 flex gap-2">
          <button 
            (click)="onViewDetails()"
            class="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors text-sm font-medium"
          >
            View Details
          </button>
          <button 
            (click)="onAddToCart()"
            [disabled]="!product.inStock || product.stockQuantity === 0"
            class="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Output() addToCart = new EventEmitter<Product>();

  onViewDetails(): void {
    // Navigation handled by routerLink
  }

  onAddToCart(): void {
    if (this.product.inStock && this.product.stockQuantity > 0) {
      this.addToCart.emit(this.product);
    }
  }

  getDiscountPercentage(): number {
    if (this.product.compareAtPrice && this.product.compareAtPrice > this.product.price) {
      return Math.round(((this.product.compareAtPrice - this.product.price) / this.product.compareAtPrice) * 100);
    }
    return 0;
  }
}
