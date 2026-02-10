import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly STORAGE_KEY = 'ecommerce_cart';
  
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  public cartItems$ = this.cartItemsSubject.asObservable();
  
  public cartCount$: Observable<number> = this.cartItemsSubject.pipe(
    map(items => items.reduce((total, item) => total + item.quantity, 0))
  );
  
  public cartTotal$: Observable<number> = this.cartItemsSubject.pipe(
    map(items => items.reduce((total, item) => total + (item.price * item.quantity), 0))
  );

  constructor() {
    this.loadFromLocalStorage();
  }

  addToCart(product: Product, quantity: number): void {
    const currentItems = this.cartItemsSubject.value;
    const existingItem = currentItems.find(item => item.productId === product.id);

    if (existingItem) {
      const newQuantity = Math.min(existingItem.quantity + quantity, product.stockQuantity);
      const updatedItems = currentItems.map(item =>
        item.productId === product.id
          ? { ...item, quantity: newQuantity }
          : item
      );
      this.cartItemsSubject.next(updatedItems);
    } else {
      const newItem: CartItem = {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: Math.min(quantity, product.stockQuantity),
        image: product.thumbnail,
        maxStock: product.stockQuantity
      };
      this.cartItemsSubject.next([...currentItems, newItem]);
    }

    this.saveToLocalStorage();
  }

  updateQuantity(productId: string, quantity: number): void {
    if (quantity < 1) return;

    const currentItems = this.cartItemsSubject.value;
    const item = currentItems.find(i => i.productId === productId);
    
    if (item) {
      const validatedQuantity = Math.min(quantity, item.maxStock);
      const updatedItems = currentItems.map(i =>
        i.productId === productId
          ? { ...i, quantity: validatedQuantity }
          : i
      );
      this.cartItemsSubject.next(updatedItems);
      this.saveToLocalStorage();
    }
  }

  removeFromCart(productId: string): void {
    const updatedItems = this.cartItemsSubject.value.filter(
      item => item.productId !== productId
    );
    this.cartItemsSubject.next(updatedItems);
    this.saveToLocalStorage();
  }

  clearCart(): void {
    this.cartItemsSubject.next([]);
    this.saveToLocalStorage();
  }

  getCartTotal(): number {
    return this.cartItemsSubject.value.reduce(
      (total, item) => total + (item.price * item.quantity),
      0
    );
  }

  getCartItems(): CartItem[] {
    return this.cartItemsSubject.value;
  }

  getCartItem(productId: string): CartItem | undefined {
    return this.cartItemsSubject.value.find(item => item.productId === productId);
  }

  private saveToLocalStorage(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.cartItemsSubject.value));
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
    }
  }

  private loadFromLocalStorage(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const items = JSON.parse(stored) as CartItem[];
        this.cartItemsSubject.next(items);
      }
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
      this.cartItemsSubject.next([]);
    }
  }

  calculateTotals(): { subtotal: number; shipping: number; tax: number; total: number } {
    const subtotal = this.getCartTotal();
    const shipping = subtotal > 100 ? 0 : 10;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;

    return { subtotal, shipping, tax, total };
  }
}
