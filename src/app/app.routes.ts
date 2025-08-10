import { Routes } from '@angular/router';
import { RouteLoginComponent } from './route-login/route-login.component';
import { RouteAboutComponent } from './route-about/route-about.component';
import { RouteContactComponent } from './route-contact/route-contact.component';
import { RouteHomeComponent } from './route-home/route-home.component';
import { RoutePageNotFoundComponent } from './route-page-not-found/route-page-not-found.component';
import { RouteProfileComponent } from './route-profile/route-profile.component';
import { RouteUserComponent } from './route-user/route-user.component';
import { AdminLazyComponent } from './lazy-loading/admin/admin.component';
import { HomeLazyComponent } from './lazy-loading/home/home.component';

export const routes: Routes = [
    // {path:'', component: RouteHomeComponent},
    // {path:'login', component:RouteLoginComponent},
    // {path:'about', component:RouteAboutComponent},
    // {path:'contact', component: RouteContactComponent},
    // // {path:'profile', component:RouteProfileComponent},
    // {path:'profile', component:RouteProfileComponent, data:{name:'John'}},  // passing data from route.
    // {path:'user/:id/:name', component:RouteUserComponent},
    // {path:'**', component:RoutePageNotFoundComponent}  // Any other route will show Page Not found

    //used for lazy loading component - admin
    //{path:'admin-lazy', component:AdminLazyComponent}  // Normal loading
    //{path:'admin-lazy', loadComponent:()=>import('./lazy-loading/admin/admin.component').then((c)=>c.AdminLazyComponent)} //Lazy loading
];
