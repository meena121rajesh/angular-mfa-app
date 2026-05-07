// import { loadRemoteModule } from '@angular-architects/native-federation';
// import { Routes } from '@angular/router';

// export const routes: Routes = [
//   {
//     path: 'login',
//     loadComponent: () => 
//         loadRemoteModule('login', './Component').then(m => m.App)
//   },
// {
//   path: 'dashboard',
//   loadChildren: () => loadRemoteModule({
//     remoteEntry: 'http://localhost:4202/remoteEntry.js',
//     remoteName: 'dashboard',
//     exposedModule: './DashboardModule'
//   }).then(m => m.DashboardModule)
// }
// ];

import { Routes } from '@angular/router';
// import { loadRemoteModule } from '@angular-architects/module-federation';
import { loadRemoteModule } from '@angular-architects/native-federation'

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () =>
      loadRemoteModule({
        remoteEntry: 'http://localhost:4201/remoteEntry.js',
        exposedModule: './routes'
      }).then(m => m.routes)
  },
  {
    path: 'dashboard',
    loadChildren: () =>
      loadRemoteModule({ 
        remoteEntry: 'http://localhost:4202/remoteEntry.js',
        exposedModule: './routes'
      }).then(m => m.routes)
  }
];