import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero-banner',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="relative h-[500px] bg-gradient-to-r from-blue-600 to-purple-600 overflow-hidden">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="relative h-full max-w-7xl mx-auto px-4 flex flex-col justify-center items-center text-center text-white">
        <h1 class="text-5xl font-bold mb-4 animate-fade-in">
          Discover Amazing Products
        </h1>
        <p class="text-xl text-gray-100 mb-8 max-w-2xl">
          Shop the latest trends in electronics, home & kitchen, sports, fashion, and more. Quality products at unbeatable prices.
        </p>
        <a 
          routerLink="/products"
          class="bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          Shop Now
        </a>
      </div>
    </div>
  `
})
export class HeroBannerComponent {}
