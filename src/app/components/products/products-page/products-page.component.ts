import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../services/product.service';
import { ProductFilterComponent } from '../product-filter/product-filter.component';
import { ProductSortComponent } from '../product-sort/product-sort.component';
import { ProductGridComponent } from '../product-grid/product-grid.component';
import { CartService } from '../../../services/cart.service';
import { ToastService } from '../../../services/toast.service';
import { Product } from '../../../models/product.model';
import { ProductFilter as ProductFilterModel } from '../../../models';
import { BreadcrumbComponent, BreadcrumbItem } from '../../shared/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [
    CommonModule, 
    ProductFilterComponent, 
    ProductSortComponent, 
    ProductGridComponent,
    BreadcrumbComponent
  ],
  template: `
    <div class="min-h-screen bg-gray-50 py-8">
      <div class="max-w-7xl mx-auto px-4">
        <app-breadcrumb [items]="breadcrumbItems()"></app-breadcrumb>

        <h1 class="text-3xl font-bold text-gray-800 mb-8">All Products</h1>

        <div class="flex flex-col lg:flex-row gap-8">
          <!-- Sidebar Filter -->
          <div class="lg:w-1/4">
            <app-product-filter 
              (filterChange)="onFilterChange($event)"
            ></app-product-filter>
          </div>

          <!-- Main Content -->
          <div class="lg:w-3/4">
            <!-- Sort Bar -->
            <div class="bg-white rounded-lg shadow-md p-4 mb-6">
              <div class="flex justify-between items-center">
                <app-product-sort 
                  (sortChange)="onSortChange($event)"
                ></app-product-sort>
                
                <p class="text-sm text-gray-600">
                  Showing {{ filteredProducts().length }} products
                </p>
              </div>
            </div>

            <!-- Product Grid -->
            @if (loading()) {
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                @for (i of [1,2,3,4,5,6]; track i) {
                  <div class="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
                    <div class="h-64 bg-gray-300"></div>
                    <div class="p-4 space-y-3">
                      <div class="h-4 bg-gray-300 rounded w-3/4"></div>
                      <div class="h-4 bg-gray-300 rounded w-1/2"></div>
                      <div class="h-6 bg-gray-300 rounded w-1/3"></div>
                    </div>
                  </div>
                }
              </div>
            } @else {
              <app-product-grid 
                [products]="filteredProducts()"
                (addToCart)="onAddToCart($event)"
              ></app-product-grid>
            }
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProductsPageComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);
  private cartService = inject(CartService);
  private toastService = inject(ToastService);

  products = signal<Product[]>([]);
  loading = signal(true);
  currentFilter = signal<ProductFilterModel>({ categories: [], priceMin: 0, priceMax: Infinity });
  currentSort = signal('default');
  categoryFilter = signal<string | null>(null);

  breadcrumbItems = computed<BreadcrumbItem[]>(() => {
    const items: BreadcrumbItem[] = [
      { label: 'Home', route: '/' }
    ];
    items.push({ label: 'Products' });
    return items;
  });

  filteredProducts = computed(() => {
    let result = this.products();

    // Apply category filter from query params
    const category = this.categoryFilter();
    if (category) {
      result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    // Apply sidebar filters
    const filter = this.currentFilter();
    if (filter.categories.length > 0) {
      result = result.filter(p => filter.categories.includes(p.category));
    }
    result = result.filter(p => p.price >= filter.priceMin && p.price <= filter.priceMax);

    // Apply sorting
    const sort = this.currentSort();
    switch (sort) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        result = [...result].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        result = [...result].sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'rating-desc':
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  });

  constructor() {
    this.productService.getAllProducts().subscribe(products => {
      this.products.set(products);
      this.loading.set(false);
    });

    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.categoryFilter.set(params['category']);
      }
    });
  }

  onFilterChange(filter: ProductFilterModel): void {
    this.currentFilter.set(filter);
  }

  onSortChange(sort: string): void {
    this.currentSort.set(sort);
  }

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product, 1);
    this.toastService.success(`${product.name} added to cart!`);
  }
}
