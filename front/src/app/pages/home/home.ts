import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CartService } from '../../core/services/cart.service';



interface Category {
  name: string;
  img: string;
}

interface Product {
  id: string;
  title: string;
  image: string;
  price: number;
  rating: number;
  badge?: string;
}
@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly cartService = inject(CartService);

  categories: Category[] = [];
  featured: Product[] = [];

  ngOnInit(): void {
    // 🌸 Catégories cosmétiques
    this.categories = [
      { name: 'skincare', img: 'https://imgs.search.brave.com/Lh0IVbOI0QEOoxFiispuL13hW-zw7dgbHEamamR83nc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cGhvdG9zLXByZW1p/dW0vcHJvZHVpdHMt/YmVhdXRlLWx1eGUt/cHJvZHVpdHMtbWFx/dWlsbGFnZS1lbnNl/bWJsZS1hY2Nlc3Nv/aXJlcy1kaWZmZXJl/bnRzLXByb2R1aXRz/LWNvc21ldGlxdWVz/LXBvdXItc29pbi1w/ZWF1Xzk1NTA4MC01/Mzg2LmpwZz9zZW10/PWFpc19pbmNvbWlu/ZyZ3PTc0MCZxPTgw' },
      { name: 'makeup', img: 'https://imgs.search.brave.com/pyY7w6KkloGvvVw8M0q-Anwd-f_TbOMWtp2hdUkUj2M/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly91cy4x/MjNyZi5jb20vNDUw/d20vbmVpcmZ5L25l/aXJmeTE4MDQvbmVp/cmZ5MTgwNDAwNTU0/LzEwMDMzMzUwMC1v/dXRpbHMtZGUtbWFx/dWlsbGFnZS1wcm9m/ZXNzaW9ubmVscy1h/dmVjLWRlcy1wcm9k/dWl0cy1kZS1iZWF1/dCVDMyVBOS1mbGF0/bGF5LXN1ci1mb25k/LWJsYW5jLmpwZz92/ZXI9Ng' },
      
    ];

    // ✨ Produits vedettes inspirés de marques coréennes
    this.featured = [
      {
        id: 'beauty-of-joseon-glow-serum',
        title: 'Beauty of Joseon – Glow Serum',
        image:
          'https://imgs.search.brave.com/SekIQ3FelfM2WNgmDza6279rvCkgIbJ9LsXvfHYjc3Q/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9ib2hl/bWlhc2tpbi5jb20v/Y2RuL3Nob3AvZmls/ZXMvS2F5U2VydW0x/LmpwZz92PTE3NTgx/MzI1MzEmd2lkdGg9/MjAwMA',
        price: 19.99,
        rating: 4.9,
        badge: 'Best Seller',
      },
      {
        id: 'cosrx-snail-mucin-essence',
        title: 'Cosrx – Snail Mucin Essence',
        image:
          'https://imgs.search.brave.com/H3ncpRiX-21EoQW60Vd4Am-EJLWimnK-j80QIy3F-ZI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9qdW5k/b3N0dWRpb3MuY29t/L2Nkbi9zaG9wL3By/b2R1Y3RzL211Y2lu/XzAyXzcyMHhfMV8x/MDI0eDEwMjQuanBn/P3Y9MTY5OTQ1MzY3/Nw',
        price: 24.99,
        rating: 4.8,
      },
      {
        id: 'innisfree-green-tea-cleanser',
        title: 'Innisfree – Green Tea Foam Cleanser',
        image:
          'https://imgs.search.brave.com/MZfKIU59W31mo9q8YSVBDQvaNflzEH-Drvuomx8qBy8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9rb3Jl/YW5za2luY2FyZS5j/b20vY2RuL3Nob3Av/cHJvZHVjdHMvSW5u/aXNmcmVlR3JlZW5U/ZWFGb2FtQ2xlYW5z/ZXJrb3JlYW5za2lu/Y2FyZW5ldGhlcmxh/bmRzMi5qcGc_dj0x/NTkyOTA2NDc1',
        price: 14.5,
        rating: 4.7,
        badge: 'Nouveau',
      },
      {
        id: 'laneige-water-sleeping-mask',
        title: 'Laneige – Water Sleeping Mask',
        image:
          'https://imgs.search.brave.com/jTHG-5IB3ONsC-lM-f6v7m9-_h9PeepV6_mAsGNRUlM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9mYWNl/dHJlYXN1cmVzLmNv/bS9jZG4vc2hvcC9w/cm9kdWN0cy9sYW5p/ZWdld2F0ZXJzbGVl/cGluZ2dlbC5qcGc_/dj0xNjMxODMzNDA3/JndpZHRoPTE0NDU',
        price: 29.99,
        rating: 4.9,
      },
    ];
  }

  addToCart(product: Product) {
    this.cartService.addItem({
      productId: product.id,
      name: product.title,
      price: product.price,
      imageUrl: product.image,
    });
    alert(`${product.title} ajouté au panier 🛍️`);
  }

}