import { Routes } from '@angular/router';
import { Layout } from './core/layouts/layout/layout';
import { BoardDetailsView } from './features/pages/board-details-view/board-details-view';

export const routes: Routes = [
    {
        path:'',
        component:Layout
    },
    {
        path:'board/:id',
        component:BoardDetailsView
    }
];
