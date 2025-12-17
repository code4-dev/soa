import { Injectable, computed, effect, signal } from '@angular/core';

export interface CartItem {
  uid: string;
  productId?: string | null;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

export interface AddToCartPayload {
  productId?: string | null;
  name: string;
  price: number;
  quantity?: number;
  imageUrl?: string;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly storageKey = 'kbeauty-cart-items';
  private readonly itemsSignal = signal<CartItem[]>(this.restoreInitial());

  readonly items = this.itemsSignal.asReadonly();
  readonly total = computed(() =>
    this.itemsSignal().reduce((sum, item) => sum + item.price * item.quantity, 0)
  );
  readonly itemCount = computed(() =>
    this.itemsSignal().reduce((count, item) => count + item.quantity, 0)
  );

  constructor() {
    effect(() => {
      this.persist(this.itemsSignal());
    });
  }

  addItem(payload: AddToCartPayload): void {
    const normalizedName = typeof payload.name === 'string' ? payload.name.trim() : '';
    const quantity = Number(payload.quantity ?? 1);
    const price = Number(payload.price ?? 0);

    if (!normalizedName || !Number.isFinite(price) || price < 0 || quantity <= 0) {
      return;
    }

    const uid = (payload.productId ?? this.slugify(normalizedName)).trim();
    const sanitizedProductId = payload.productId?.trim()
      ? payload.productId.trim()
      : null;

    this.itemsSignal.update((items) => {
      const existingIndex = items.findIndex((item) => item.uid === uid);
      if (existingIndex > -1) {
        const updated = [...items];
        const current = updated[existingIndex];
        updated[existingIndex] = {
          ...current,
          productId: current.productId ?? sanitizedProductId ?? null,
          quantity: Math.min(current.quantity + Math.floor(quantity), 99),
        };
        return updated;
      }

      const nextItem: CartItem = {
        uid,
        productId: sanitizedProductId,
        name: normalizedName,
        price,
        quantity: Math.min(Math.floor(quantity), 99),
        imageUrl: payload.imageUrl?.trim() || undefined,
      };

      return [...items, nextItem];
    });
  }

  updateQuantity(uid: string, quantity: number): void {
    const normalizedQuantity = Math.floor(Number(quantity));

    if (!uid) {
      return;
    }

    if (!Number.isFinite(normalizedQuantity) || normalizedQuantity <= 0) {
      this.removeItem(uid);
      return;
    }

    this.itemsSignal.update((items) =>
      items.map((item) =>
        item.uid === uid
          ? { ...item, quantity: Math.min(normalizedQuantity, 99) }
          : item
      )
    );
  }

  removeItem(uid: string): void {
    if (!uid) {
      return;
    }
    this.itemsSignal.update((items) => items.filter((item) => item.uid !== uid));
  }

  clearCart(): void {
    this.itemsSignal.set([]);
  }

  private restoreInitial(): CartItem[] {
    if (typeof window === 'undefined') {
      return [];
    }

    const raw = window.localStorage.getItem(this.storageKey);
    if (!raw) {
      return [];
    }

    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }

      return parsed
        .filter((item: any) => item && typeof item.uid === 'string')
        .map((item: any) => {
          const uid = String(item.uid).trim();
          const name = String(item.name ?? '').trim();
          const price = Number(item.price ?? 0);
          const quantity = Math.floor(Number(item.quantity ?? 1));

          if (!uid || !name || !Number.isFinite(price) || price < 0 || quantity <= 0) {
            return null;
          }

          return {
            uid,
            productId: item.productId ? String(item.productId).trim() : null,
            name,
            price,
            quantity: Math.min(quantity, 99),
            imageUrl: item.imageUrl ? String(item.imageUrl).trim() : undefined,
          } as CartItem;
        })
        .filter((item): item is CartItem => !!item);
    } catch {
      return [];
    }
  }

  private persist(items: CartItem[]): void {
    if (typeof window === 'undefined') {
      return;
    }
    window.localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  private slugify(value: string): string {
    const base = value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return base || `item-${Date.now()}`;
  }
}
