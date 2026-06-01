import { Routes } from '@angular/router';
import { HomePageComponent } from './home-page/home-page';
import { ProductsPageComponent } from './products-page/products-page';

export const routes: Routes = [
    { path: 'home', component: HomePageComponent },
    { path: 'products', component: ProductsPageComponent }
];
