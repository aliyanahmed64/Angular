import { Component, Output, EventEmitter, model } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-sort',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="flex items-center gap-4">
      <label class="text-sm text-gray-600">Sort by:</label>
      <select 
        [(ngModel)]="sortBy"
        (ngModelChange)="onSortChange()"
        class="form-select rounded-lg border-gray-300 text-sm focus:ring-blue-500 focus:border-blue-500"
      >
        <option value="default">Default</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="name-asc">Name: A-Z</option>
        <option value="name-desc">Name: Z-A</option>
        <option value="rating-desc">Highest Rated</option>
      </select>
    </div>
  `
})
export class ProductSortComponent {
  @Output() sortChange = new EventEmitter<string>();

  sortBy = model('default');

  onSortChange(): void {
    this.sortChange.emit(this.sortBy());
  }
}
