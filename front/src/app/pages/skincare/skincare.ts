import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CartService } from '../../core/services/cart.service';

interface Product {
  id: number;
  title: string;
  image: string;
  price: number;
  rating: number;
  badge?: string;
}

@Component({
  selector: 'app-skincare',
  imports: [CommonModule],
  templateUrl: './skincare.html',
  styleUrl: './skincare.css',
})
export class Skincare {
  private readonly cartService = inject(CartService);
   categories = [
    { id: 1, name: 'Nettoyants', img: 'https://imgs.search.brave.com/egSCgViIfMws87mEG2TBK0Va_xb3vzo7EC28IoymupU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9rb3No/aWNvc21ldGljcy5m/ci9jZG4vc2hvcC9j/b2xsZWN0aW9ucy9i/YW5uaWVyZV9uZXR0/b3lhbnQucG5nP3Y9/MTc0MDEzOTAwNCZ3/aWR0aD0xNTAw' },
    { id: 2, name: 'Hydratants', img: 'https://imgs.search.brave.com/1V5t0kYhQvIVBQLeBPXIdtsP8eK7ouvPfj-pueCxSxQ/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly93d3cu/c2VzZGVybWEuY29t/L29uL2RlbWFuZHdh/cmUuc3RhdGljLy0v/U2l0ZXMtc2VzZGVy/bWFfbmF2aWdhdGlv/bl91c2EvZGVmYXVs/dC9kdzE1MjlhYzMy/L2NhdGVnb3J5L21v/YmlsZS9jYXRlZ19t/b2lzdHVyaXplcnNf/bW9iaWxlLmpwZw' },
    { id: 3, name: 'Masques', img: 'https://imgs.search.brave.com/k542VN4ZqfO8iLuLxfV_MUCCXiteyQdbpSoToe3PPXM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/ODFpUXQrWW9jU0wu/anBn' },
    { id: 4, name: 'Sérums', img: 'https://imgs.search.brave.com/D7d8FBo23n1gA92_sRFmYhmxYst7gl-CS1jY00O9mmw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/YXJvbWEtem9uZS5j/b20vZF9kZWZhdWx0/X3BsYWNlaG9sZGVy/LnBuZy9jX2ZpdCxx/X2F1dG8sZl9hdXRv/LHdfMzQzL2Jfbm9u/ZS92MS9jZi8weHN6/MnI3bzd0M3ovMTkx/amtlcFFKMjNma2Rr/cHh0SzNSNC9iZDg5/YzkwYWIwOTJhYTJj/OGIyNDczYzEzNThj/NzFmNC9DYXJyb3Vz/ZWxfQWNpZGUtSHlh/bHVyb25pcXVlX01v/ZGVsZV9Nb2JpbGVf/MjUwMHgxNTY2Lmpw/Zw' }
  ];

  featured: Product[] = [
    { id: 1, title: 'Crème hydratante', image: 'https://imgs.search.brave.com/Nv0BgZ6Y8P_i4rEPEMs964Ixi2_L5FecW2nt99AdhOM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly91cy4x/MjNyZi5jb20vNDUw/d20vYW5uZWxldmVu/L2FubmVsZXZlbjIw/MDQvYW5uZWxldmVu/MjAwNDAwNTU1LzE0/NDk0NDcyMC1jciVD/MyVBOG1lLWh5ZHJh/dGFudGUtcG91ci1s/ZS12aXNhZ2UtZGFu/cy11bi1wb3QtY29z/bSVDMyVBOXRpcXVl/cy1kZS1sdXhlLXBv/dXItbGUtc29pbi1k/ZS1sYS1wZWF1LWV0/LXByb2R1aXQuanBn/P3Zlcj02', price: 25.99, rating: 4.5, badge: 'Top' },
    { id: 2, title: 'Sérum éclat', image: 'https://imgs.search.brave.com/2FWyAKDxZ5RTsOIvJSXpz7YaeoI4EQLMTb87X0nz_YY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Y2xhcmlucy5mci9k/dy9pbWFnZS92Mi9B/QUZTX1BSRC9vbi9k/ZW1hbmR3YXJlLnN0/YXRpYy8tL1NpdGVz/LWNsYXJpbnMtbWFz/dGVyLXByb2R1Y3Rz/L2RlZmF1bHQvZHc1/M2QzNDM2Ny9vcmln/aW5hbC84MDEwMjM1/MF9vcmlnaW5hbF9v/cmlnaW5hbF9YLmpw/Zz9zdz0xMDAwJnNo/PTEwMDA', price: 35.00, rating: 4.8 },
    { id: 3, title: 'Masque purifiant', image: 'https://imgs.search.brave.com/X1zSpPkhTBzK9Dhz3WmlQdL_BST4QZY1sTHnkMtV8Zs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9ibG9n/Lm1hZGVtb2lzZWxs/ZS1iaW8uY29tL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDIyLzEw/L0RTQzA2OTU4LTEt/MS0zMDB4MzAwLmpw/Zw', price: 15.50, rating: 4.2, badge: 'Nouveau' },
    { id: 4, title: 'Nettoyant visage', image: 'https://imgs.search.brave.com/0jobrHkJCuthcxBk3CNNraeXEMHng54JR6fcqRTJXpI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bW9uY29ybmVyYi5j/b20vMTgxMTMtcHJv/ZHVjdF9taW4vbW91/c3NlLW5ldHRveWFu/dGUtdmlzYWdlLWRv/dWNldXItYW50aS10/aXJhaWxsZW1lbnQt/bGEtY2Fub3BlZS1v/cmkuanBn', price: 20.00, rating: 4.7 }
  ];

  addToCart(product: Product) {
    this.cartService.addItem({
      productId: `skincare-${product.id}`,
      name: product.title,
      price: product.price,
      imageUrl: product.image,
    });
  }
  

}
