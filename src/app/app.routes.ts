import { Routes } from '@angular/router';
// The project generated a standalone Home component under `features/home/home/home.ts`
// which exports `Home`. Import that instead of the non-existent components path.
import { Home } from './features/home/home/home';

export const routes: Routes = [
    { path: '', component: Home, title: 'MadMade Store | Home' },
];
