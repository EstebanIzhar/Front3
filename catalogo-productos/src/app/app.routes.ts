
import { Routes } from '@angular/router';
import { ProductListComponent } from './pages/product-list/product-list';
import { ProductDetailComponent } from './pages/product-detail/product-detail';

export const routes: Routes = [
  { path: '', component: ProductListComponent },
  { path: 'productos/:id', component: ProductDetailComponent },
  { path: '**', redirectTo: '' }
];