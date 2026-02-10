import { Injectable } from '@angular/core';
import { Order } from '../models/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private readonly STORAGE_KEY = 'ecommerce_orders';

  placeOrder(order: Order): Order {
    const orders = this.getOrders();
    orders.push(order);
    this.saveOrders(orders);
    return order;
  }

  getLatestOrder(): Order | null {
    const orders = this.getOrders();
    if (orders.length > 0) {
      return orders[orders.length - 1];
    }
    return null;
  }

  getOrderHistory(): Order[] {
    return this.getOrders();
  }

  getOrderById(orderId: string): Order | undefined {
    return this.getOrders().find(order => order.orderId === orderId);
  }

  generateOrderId(): string {
    return 'ORD-' + Date.now().toString(36).toUpperCase();
  }

  private getOrders(): Order[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored) as Order[];
      }
    } catch (error) {
      console.error('Error loading orders from localStorage:', error);
    }
    return [];
  }

  private saveOrders(orders: Order[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(orders));
    } catch (error) {
      console.error('Error saving orders to localStorage:', error);
    }
  }
}
