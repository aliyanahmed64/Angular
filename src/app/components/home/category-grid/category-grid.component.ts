import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../services/product.service';
import { CategoryCardComponent } from '../category-card/category-card.component';
import { Category } from '../../../models/product.model';

@Component({
  selector: 'app-category-grid',
  standalone: true,
  imports: [CommonModule, CategoryCardComponent],
  template: `
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="text-3xl font-bold text-gray-800 mb-8">Shop by Category</h2>
        
        @if (categories$ | async; as categories) {
          @if (categories.length > 0) {
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              @for (category of categories; track category.id) {
                <app-category-card [category]="category"></app-category-card>
              }
            </div>
          } @else {
            <div class="text-center py-12 text-gray-500">
              No categories available at the moment.
            </div>
          }
        } @else {
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            @for (i of [1,2,3,4]; track i) {
              <div class="h-48 bg-gray-200 rounded-lg animate-pulse"></div>
            }
          </div>
        }
      </div>
    </section>
  `
})
export class CategoryGridComponent {
  private productService = inject(ProductService);
  categories$ = this.productService.getCategories();
}
