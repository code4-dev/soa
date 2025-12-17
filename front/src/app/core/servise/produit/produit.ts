import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CartService } from '../../../core/services/cart.service';
interface Product {
  id: number;
  title: string;
  image: string;
  price: number;
  rating: number;
  badge?: string;
  onSale?: boolean;
}
@Component({
  selector: 'app-produit',
  imports: [CommonModule],
  templateUrl: './produit.html',
  styleUrl: './produit.css',
})
export class Produit {
  private readonly cartService = inject(CartService);
  onSale: Product[] = [
    { id: 1, title: 'Crème anti-âge', image: 'https://imgs.search.brave.com/Hrfs5qAipotlfUDAKmz28CC6QgGKp7NETq_lPanRuIw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jYWNo/ZXNob3BwaW5nLmNv/c21vcG9saXRhbi5m/ci9kYXRhL3Bob3Rv/L3c2ODBfY2kvc2Nv/cy82dC9zaGlzZWlk/by5qcGc', price: 29.99, rating: 4.6, onSale: true, badge: 'Solde' },
    { id: 2, title: 'Sérum vitamine C', image: 'https://imgs.search.brave.com/IXq993oa6USG8FVP0yWkPS6IBJzv3hpGZEMVOzbydWo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bW9uY29ybmVyYi5j/b20vbW9kdWxlcy90/b3RjdXN0b21maWVs/ZHMvdXBsb2Fkcy9p/bWFnZS9zZXJ1bS12/aXRhbWluZS1jLWJp/by12aXNhZ2UuanBn', price: 19.99, rating: 4.4, onSale: true, badge: 'Solde' },
    { id: 3, title: 'Masque purifiant', image: 'https://imgs.search.brave.com/X1zSpPkhTBzK9Dhz3WmlQdL_BST4QZY1sTHnkMtV8Zs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9ibG9n/Lm1hZGVtb2lzZWxs/ZS1iaW8uY29tL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDIyLzEw/L0RTQzA2OTU4LTEt/MS0zMDB4MzAwLmpw/Zw', price: 14.99, rating: 4.2, onSale: true, badge: 'Solde' },
    { id: 4, title: 'Nettoyant visage', image: 'https://imgs.search.brave.com/0jobrHkJCuthcxBk3CNNraeXEMHng54JR6fcqRTJXpI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bW9uY29ybmVyYi5j/b20vMTgxMTMtcHJv/ZHVjdF9taW4vbW91/c3NlLW5ldHRveWFu/dGUtdmlzYWdlLWRv/dWNldXItYW50aS10/aXJhaWxsZW1lbnQt/bGEtY2Fub3BlZS1v/cmkuanBn', price: 17.50, rating: 4.5, onSale: true, badge: 'Solde' }
  ];

  addToCart(product: Product) {
    this.cartService.addItem({
      productId: `sale-${product.id}`,
      name: product.title,
      price: product.price,
      imageUrl: product.image,
    });
  }

}
