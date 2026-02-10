import { Component, Output, EventEmitter, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../services/product.service';
import { ProductFilter as ProductFilterModel } from '../../../models';

@Component({
  selector: 'app-product-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-white rounded-lg shadow-md p-6">
      <div class="flex justify-between items-center mb-6">
        <h3 class="text-lg font-semibold text-gray-800">Filters</h3>
        <button 
          (click)="clearFilters()"
          class="text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          Clear All
        </button>
      </div>

      <!-- Categories -->
      <div class="mb-6">
        <h4 class="text-sm font-medium text-gray-700 mb-3">Categories</h4>
        <div class="space-y-2">
          @for (category of categories(); track category) {
            <label class="flex items-center cursor-pointer">
              <input 
                type="checkbox"
                [checked]="isCategorySelected(category)"
                (change)="toggleCategory(category)"
                class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span class="ml-2 text-sm text-gray-600">{{ category }}</span>
            </label>
          }
        </div>
      </div>

      <!-- Price Range -->
      <div class="mb-6">
        <h4 class="text-sm font-medium text-gray-700 mb-3">Price Range</h4>
        <div class="flex items-center gap-2">
          <div class="flex-1">
            <label class="text-xs text-gray-500 mb-1 block">Min</label>
            <input 
              type="number"
              [(ngModel)]="priceMin"
              (ngModelChange)="onFilterChange()"
              placeholder="0"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
            />
          </div>
          <span class="text-gray-400">-</span>
          <div class="flex-1">
            <label class="text-xs text-gray-500 mb-1 block">Max</label>
            <input 
              type="number"
              [(ngModel)]="priceMax"
              (ngModelChange)="onFilterChange()"
              placeholder="1000"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
            />
          </div>
        </div>
      </div>

      <!-- Apply Button -->
      <button 
        (click)="applyFilters()"
        class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
      >
        Apply Filters
      </button>
    </div>
  `
})
export class ProductFilterComponent {
  @Output() filterChange = new EventEmitter<ProductFilterModel>();

  private productService = inject(ProductService);
  
  selectedCategories = signal<string[]>([]);
  categories = signal<string[]>([]);
  priceMin: number | null = null;
  priceMax: number | null = null;

  constructor() {
    this.productService.getAllProducts().subscribe(products => {
      const cats = [...new Set(products.map(p => p.category))];
      this.categories.set(cats);
    });
  }

  isCategorySelected(category: string): boolean {
    return this.selectedCategories().includes(category);
  }

  toggleCategory(category: string): void {
    this.selectedCategories.update(cats => {
      if (cats.includes(category)) {
        return cats.filter(c => c !== category);
      }
      return [...cats, category];
    });
  }

  onFilterChange(): void {
    // Emit preview of filter
  }

  applyFilters(): void {
    const filter: ProductFilterModel = {
      categories: this.selectedCategories(),
      priceMin: this.priceMin ?? 0,
      priceMax: this.priceMax ?? Infinity
    };
    this.filterChange.emit(filter);
  }

  clearFilters(): void {
    this.selectedCategories.set([]);
    this.priceMin = null;
    this.priceMax = null;
    this.filterChange.emit({
      categories: [],
      priceMin: 0,
      priceMax: Infinity
    });
  }
}
