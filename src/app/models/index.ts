export interface ProductFilter {
  categories: string[];
  priceMin: number;
  priceMax: number;
}

export interface ProductSort {
  field: 'price' | 'name' | 'rating';
  direction: 'asc' | 'desc';
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration: number;
}
