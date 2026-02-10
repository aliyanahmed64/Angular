import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../models/product.model';
import { StarRatingComponent } from '../../shared/star-rating/star-rating.component';

@Component({
  selector: 'app-product-info',
  standalone: true,
  imports: [CommonModule, StarRatingComponent],
  template: `
    <div>
      <!-- Brand -->
      <p class="text-sm text-blue-600 font-medium mb-2">{{ product.brand }}</p>
      
      <!-- Name -->
      <h1 class="text-3xl font-bold text-gray-800 mb-4">{{ product.name }}</h1>
      
      <!-- Rating -->
      <div class="flex items-center gap-4 mb-4">
        <app-star-rating 
          [rating]="product.rating" 
          [reviewCount]="product.reviewCount"
        ></app-star-rating>
        <span class="text-sm text-gray-500">SKU: {{ product.sku }}</span>
      </div>
      
      <!-- Price -->
      <div class="flex items-center gap-4 mb-6">
        <span class="text-4xl font-bold text-blue-600">\${{ product.price.toFixed(2) }}</span>
        @if (product.compareAtPrice && product.compareAtPrice > product.price) {
          <span class="text-xl text-gray-400 line-through">\${{ product.compareAtPrice.toFixed(2) }}</span>
          <span class="bg-red-100 text-red-800 text-sm font-medium px-2 py-1 rounded">
            Save {{ getSavingsPercentage() }}%
          </span>
        }
      </div>
      
      <!-- Stock Status -->
      <div class="mb-6">
        @if (product.inStock && product.stockQuantity > 0) {
          <span class="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
            In Stock ({{ product.stockQuantity }} available)
          </span>
        } @else {
          <span class="bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full">
            Out of Stock
          </span>
        }
      </div>
      
      <!-- Short Description -->
      <p class="text-gray-600 mb-6">{{ product.description }}</p>
      
      <!-- Long Description -->
      <p class="text-gray-600 mb-6 leading-relaxed">{{ product.longDescription }}</p>
      
      <!-- Tags -->
      @if (product.tags.length > 0) {
        <div class="flex flex-wrap gap-2 mb-6">
          @for (tag of product.tags; track tag) {
            <span class="bg-gray-100 text-gray-600 text-sm px-3 py-1 rounded-full">
              {{ tag }}
            </span>
          }
        </div>
      }
      
      <!-- Specifications -->
      @if (hasSpecifications()) {
        <div class="border-t pt-6">
          <h3 class="text-lg font-semibold text-gray-800 mb-4">Specifications</h3>
          <div class="bg-gray-50 rounded-lg overflow-hidden">
            <table class="w-full">
              <tbody>
                @for (key of specificationKeys(); track key) {
                  <tr class="border-b last:border-b-0">
                    <td class="py-3 px-4 text-sm font-medium text-gray-600 w-1/3">{{ key }}</td>
                    <td class="py-3 px-4 text-sm text-gray-800">{{ product.specifications[key] }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      }
    </div>
  `
})
export class ProductInfoComponent {
  @Input({ required: true }) product!: Product;

  getSavingsPercentage(): number {
    if (this.product.compareAtPrice && this.product.compareAtPrice > this.product.price) {
      return Math.round(((this.product.compareAtPrice - this.product.price) / this.product.compareAtPrice) * 100);
    }
    return 0;
  }

  hasSpecifications(): boolean {
    return this.product.specifications && Object.keys(this.product.specifications).length > 0;
  }

  specificationKeys(): string[] {
    return Object.keys(this.product.specifications || {});
  }
}
