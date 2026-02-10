import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, catchError, shareReplay, map, of } from 'rxjs';
import { Product, Category } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private readonly DATA_URL = 'assets/data/products.json';
  
  private productsSubject = new BehaviorSubject<Product[]>([]);
  private categoriesSubject = new BehaviorSubject<Category[]>([]);
  private productsCache$?: Observable<Product[]>;
  private categoriesCache$?: Observable<Category[]>;

  constructor() {
    this.loadProducts();
  }

  private loadProducts(): void {
    this.getAllProducts().subscribe();
  }

  getAllProducts(): Observable<Product[]> {
    if (!this.productsCache$) {
      this.productsCache$ = this.http.get<{products: Product[], categories: Category[]}>(this.DATA_URL).pipe(
        map(response => response.products),
        catchError(error => {
          console.error('Error loading products:', error);
          return of([]);
        }),
        shareReplay(1)
      );
    }
    
    this.productsCache$.subscribe(products => {
      if (products.length > 0) {
        this.productsSubject.next(products);
      }
    });

    return this.productsCache$;
  }

  getProductById(id: string): Observable<Product | undefined> {
    return this.getAllProducts().pipe(
      map(products => products.find(p => p.id === id)),
      catchError(error => {
        console.error('Error loading product:', error);
        return of(undefined);
      })
    );
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.getAllProducts().pipe(
      map(products => products.filter(p => p.category === category)),
      catchError(error => {
        console.error('Error filtering products by category:', error);
        return of([]);
      })
    );
  }

  getFeaturedProducts(): Observable<Product[]> {
    return this.getAllProducts().pipe(
      map(products => products.filter(p => p.featured)),
      catchError(error => {
        console.error('Error loading featured products:', error);
        return of([]);
      })
    );
  }

  getRelatedProducts(productId: string, category: string): Observable<Product[]> {
    return this.getAllProducts().pipe(
      map(products => products
        .filter(p => p.category === category && p.id !== productId)
        .slice(0, 4)
      ),
      catchError(error => {
        console.error('Error loading related products:', error);
        return of([]);
      })
    );
  }

  getCategories(): Observable<Category[]> {
    if (!this.categoriesCache$) {
      this.categoriesCache$ = this.http.get<{products: Product[], categories: Category[]}>(this.DATA_URL).pipe(
        map(response => response.categories),
        catchError(error => {
          console.error('Error loading categories:', error);
          return of([]);
        }),
        shareReplay(1)
      );
    }

    this.categoriesCache$.subscribe(categories => {
      if (categories.length > 0) {
        this.categoriesSubject.next(categories);
      }
    });

    return this.categoriesCache$;
  }

  getAllCategoriesFromProducts(products: Product[]): string[] {
    return [...new Set(products.map(p => p.category))];
  }
}
