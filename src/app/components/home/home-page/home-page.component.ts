import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroBannerComponent } from '../hero-banner/hero-banner.component';
import { FeaturedProductsComponent } from '../featured-products/featured-products.component';
import { CategoryGridComponent } from '../category-grid/category-grid.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, HeroBannerComponent, FeaturedProductsComponent, CategoryGridComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <app-hero-banner></app-hero-banner>
      <app-category-grid></app-category-grid>
      <app-featured-products></app-featured-products>
    </div>
  `
})
export class HomePageComponent {}
