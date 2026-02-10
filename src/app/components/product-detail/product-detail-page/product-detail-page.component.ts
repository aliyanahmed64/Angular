import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../services/product.service';
import { CartService } from '../../../services/cart.service';
import { ToastService } from '../../../services/toast.service';
import { Product } from '../../../models/product.model';
import { ProductImageGalleryComponent } from '../product-image-gallery/product-image-gallery.component';
import { ProductInfoComponent } from '../product-info/product-info.component';
import { AddToCartComponent } from '../add-to-cart/add-to-cart.component';
import { RelatedProductsComponent } from '../related-products/related-products.component';
import { BreadcrumbComponent, BreadcrumbItem } from '../../shared/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-product-detail-page',
  standalone: true,
  imports: [
    CommonModule,
    ProductImageGalleryComponent,
    ProductInfoComponent,
    AddToCartComponent,
    RelatedProductsComponent,
    BreadcrumbComponent
  ],
  template: `
    <div class="min-h-screen bg-gray-50 py-8">
      <div class="max-w-7xl mx-auto px-4">
        @if (loading()) {
          <div class="animate-pulse">
            <div class="h-8 bg-gray-300 rounded w-1/3 mb-8"></div>
            <div class="grid md:grid-cols-2 gap-8">
              <div class="h-96 bg-gray-300 rounded-lg"></div>
              <div class="space-y-4">
                <div class="h-6 bg-gray-300 rounded w-1/4"></div>
                <div class="h-8 bg-gray-300 rounded w-3/4"></div>
                <div class="h-10 bg-gray-300 rounded w-1/3"></div>
                <div class="h-24 bg-gray-300 rounded"></div>
              </div>
            </div>
          </div>
        } @else if (product(); as p) {
          <app-breadcrumb [items]="breadcrumbItems(p)"></app-breadcrumb>

          <!-- Product Details -->
          <div class="grid md:grid-cols-2 gap-8 mb-16">
            <app-product-image-gallery 
              [images]="p.images"
              [productName]="p.name"
            ></app-product-image-gallery>

            <div>
              <app-product-info [product]="p"></app-product-info>
              
              <div class="mt-8 pt-8 border-t">
                <app-add-to-cart 
                  [product]="p"
                  (addToCart)="onAddToCart($event)"
                ></app-add-to-cart>
              </div>
            </div>
          </div>

          <!-- Related Products -->
          <app-related-products 
            [products]="relatedProducts()"
          ></app-related-products>
        } @else {
          <div class="text-center py-16">
            <h2 class="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
            <p class="text-gray-600 mb-8">The product you're looking for doesn't exist or has been removed.</p>
            <button 
              (click)="goToProducts()"
              class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Browse Products
            </button>
          </div>
        }
      </div>
    </div>
  `
})
export class ProductDetailPageComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);
  private cartService = inject(CartService);
  private toastService = inject(ToastService);

  product = signal<Product | undefined>(undefined);
  relatedProducts = signal<Product[]>([]);
  loading = signal(true);

  breadcrumbItems = (p: Product): BreadcrumbItem[] => {
    return [
      { label: 'Home', route: '/' },
      { label: 'Products', route: '/products' },
      { label: 'Products', route: '/products?category=' + p.category.toLowerCase() },
      { label: p.name }
    ];
  };

  constructor() {
    this.route.params.subscribe(params => {
      const productId = params['id'];
      if (productId) {
        this.loadProduct(productId);
      }
    });
  }

  private loadProduct(id: string): void {
    this.loading.set(true);
    
    this.productService.getProductById(id).subscribe(p => {
      this.product.set(p);
      this.loading.set(false);

      if (p) {
        this.loadRelatedProducts(p);
      }
    });
  }

  private loadRelatedProducts(product: Product): void {
    this.productService.getRelatedProducts(product.id, product.category).subscribe(products => {
      this.relatedProducts.set(products);
    });
  }

  onAddToCart(event: { product: Product; quantity: number }): void {
    this.cartService.addToCart(event.product, event.quantity);
    this.toastService.success(`${event.product.name} added to cart!`);
  }

  goToProducts(): void {
    this.router.navigate(['/products']);
  }
}
