import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Category } from '../../../models/product.model';

@Component({
  selector: 'app-category-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <a 
      [routerLink]="['/products']" 
      [queryParams]="{ category: category.slug }"
      class="block relative rounded-lg overflow-hidden group"
    >
      <img 
        [src]="category.image" 
        [alt]="category.name"
        class="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-300"
      />
      <div class="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-50 transition-opacity"></div>
      <div class="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent">
        <h3 class="text-white font-semibold text-lg">{{ category.name }}</h3>
        <p class="text-gray-200 text-sm">{{ category.productCount }} products</p>
      </div>
    </a>
  `
})
export class CategoryCardComponent {
  @Input({ required: true }) category!: Category;
}
