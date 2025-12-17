import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface OrderPayload {
  items: Array<{
    productId?: string | null;
    name: string;
    price: number;
    quantity: number;
    imageUrl?: string | null;
  }>;
  paymentMethod: 'card' | 'cash_on_delivery';
  contact: {
    name: string;
    email: string;
    phone: string;
  };
  shippingAddress: {
    line1: string;
    line2?: string | null;
    city: string;
    postalCode: string;
    country: string;
  };
}

export interface OrderResponse {
  _id: string;
  totalAmount: number;
  payment: {
    method: 'card' | 'cash_on_delivery';
    status: 'pending' | 'paid' | 'failed';
  };
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000/orders';

  createOrder(payload: OrderPayload): Observable<OrderResponse> {
    return this.http.post<OrderResponse>(this.baseUrl, payload);
  }

  getOrders(): Observable<OrderResponse[]> {
    return this.http.get<OrderResponse[]>(this.baseUrl);
  }
}
