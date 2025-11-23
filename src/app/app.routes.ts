import { Routes } from '@angular/router';
// The project generated a standalone Home component under `features/home/home/home.ts`
// which exports `Home`. Import that instead of the non-existent components path.
import { Home } from './features/home/home/home';
import { Layout } from './core/layout/layout';
import { Collections } from './features/collections/collections/collections';
import { Story } from './features/story/story/story';
import { Support } from './features/support/support/support';


export const routes: Routes = [
    {
        path: '',
        component: Layout,
        children: [
            { path: '', component: Home, title: 'MadMade Store | Home' },
            { path: 'collections', component: Collections, title: 'MadMade Store | Collections' },
            { path: 'story', component: Story, title: 'MadMade Store | Story' },
            { path: 'support', component: Support, title: 'MadMade Store | Support' }
        ],
    },
    
];
