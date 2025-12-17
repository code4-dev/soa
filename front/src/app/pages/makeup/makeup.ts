import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CartService } from '../../core/services/cart.service';

interface MakeupProduct {
  id: string;
  title: string;
  image: string;
  price: number;
  rating: number;
  badge?: string;
}

@Component({
  selector: 'app-makeup',
  imports: [CommonModule],
  templateUrl: './makeup.html',
  styleUrl: './makeup.css',
})
export class Makeup {
  private readonly cartService = inject(CartService);

  makeupCategories = [
    { name: 'Lèvres', img: 'https://imgs.search.brave.com/GT-0FRF_4vKQS8Jm7dQOwsOG0rcEgronPzZ-q4H02x4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NjFObmd6NzhacEwu/anBn' },
    { name: 'Yeux', img: 'https://imgs.search.brave.com/z6zjSj__4y7vc_e_kA2GufxXFh_6riKFLExkXXKrBlg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvODI4/NjA1MzUvcGhvdG8v/d29tYW4tYXBwbHlp/bmctbWFzY2FyYS5q/cGc_cz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/bGthNlI2QkZVY3NC/YmsyOFRrUnptOGVt/Sk9FVnBZdHlRQ1B2/dHN6Nzk4Zz0' },
    { name: 'Teint', img: 'https://imgs.search.brave.com/xysiftcoQpU_gWpq7Iwhibpe4e2ctpcHRoFvNSA0WDU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hcnRk/ZWNvLmRlL2Nkbi9z/aG9wL2ZpbGVzLzEw/MDB4MTAwMF9TaG9w/X3RoZV9Mb29rX0Vi/ZW5tYWVzc2lnZXIt/VGVpbnRfNjAweDYw/MC5wbmc_dj0xNzE0/NjUzNTMy' },
    { name: 'Accessoires', img: 'https://imgs.search.brave.com/vLvxjdEsftYbw97HL3CCdlYo3e7EQyynNyR_6Ucz8-k/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLm1h/a2V1cHN0b3JlLmRl/L28vb2Qvb2Rib3Zi/bnBxd3R6LmpwZw' }
  ];

  makeupList: MakeupProduct[] = [
    {
      id: 'makeup-tint-lip-velvet',
      title: 'Tint Lip Velvet',
      image:
        'https://imgs.search.brave.com/ERduL-v8CIRbj_OCbLvU3fNzccvgPvf4AqZq8pI0OdY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pNS53/YWxtYXJ0aW1hZ2Vz/LmNvbS9hc3IvZThi/OWQwZTItYTUwOC00/ZTVhLWI4NjctNjlk/ZDc5ZDE0NTBmLmIx/MWUyOWJmODk1Mzg5/YTAxZjMyMTg1MWVj/NmVmZDlmLmpwZWc_/b2RuSGVpZ2h0PTU4/MCZvZG5XaWR0aD01/ODAmb2RuQmc9RkZG/RkZG',
      price: 14.9,
      rating: 4.8,
      badge: 'Nouveau',
    },
    {
      id: 'makeup-bb-cream-glow',
      title: 'BB Cream Glow',
      image:
        'https://imgs.search.brave.com/bJOUk4m9ax5iJnax0tAx6n_SJIS336ILel0i6C5aWvg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NjFjRWk5YjZpa0wu/anBn',
      price: 19.9,
      rating: 4.9,
    },
    {
      id: 'makeup-cushion-foundation',
      title: 'Cushion Foundation',
      image:
        'https://imgs.search.brave.com/UpU5mjC-UMEdc-uG9ml_cIB3OnCh6VdxL3EVYmpajjU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzFYV2c5Sk5yb0wu/anBn',
      price: 24.5,
      rating: 4.7,
    },
    {
      id: 'makeup-eyeliner-waterproof',
      title: 'Eyeliner Waterproof',
      image:
        'https://imgs.search.brave.com/1JPI3wNcQXfId3DmIotGVe_Lpb3hOMT82jthqc_2a3I/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NjFxM2FuTEZCdUwu/anBn',
      price: 9.9,
      rating: 4.5,
    },
  ];

  addToCart(product: MakeupProduct) {
    this.cartService.addItem({
      productId: product.id,
      name: product.title,
      price: product.price,
      imageUrl: product.image,
    });
  }

}