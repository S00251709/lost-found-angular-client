import { Routes } from '@angular/router';
import { ItemList } from './features/items/pages/item-list/item-list';
import { ItemDetails } from './features/items/pages/item-details/item-details';
import { ItemForm } from './features/items/pages/item-form/item-form';
import { Register } from './features/auth/pages/register/register';
import { Login } from './features/auth/pages/login/login';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'items',
        pathMatch: 'full'
    },
    {
        path: 'items',
        component: ItemList
    },
    {
        path: 'items/new',
        component: ItemForm
    },
    {
        path: 'items/:id/edit',
        component: ItemForm
    },
    {
        path: 'items/:id',
        component: ItemDetails
    },
    {
        path: 'register',
        component: Register
    },
    {
        path: 'login',
        component: Login
    },
    
];
