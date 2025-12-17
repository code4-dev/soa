import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Skincare } from './pages/skincare/skincare';
import { Makeup } from './pages/makeup/makeup';
import { Produit } from './core/servise/produit/produit';
import { Login } from './pages/auth/login/login';
import { Profile } from './pages/profile/profile';
import { Register } from './pages/auth/register/register';
import { CartComponent } from './core/servise/cart/cart';
import { CheckoutComponent } from './core/servise/order/order';
import { Dashbord } from './pages/admin/dashbord/dashbord';
import { authGuard } from './core/guards/auth.guard';


export const routes: Routes = [
  { path: '', component: Home },
  { path: 'skincare', component: Skincare },
  { path: 'makeup', component: Makeup },
  { path: 'produit', component: Produit },
  { path: 'panier', component: CartComponent },
  { path: 'paiement', component: CheckoutComponent, canActivate: [authGuard] },
  { path: 'auth/login', component: Login },
  { path: 'auth/register', component: Register },
  { path: 'profile', component: Profile},
  { path: 'admin', component: Dashbord },
  { path: '**', redirectTo: '' }
];


export class AppRoutingModule { }
