import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/curriculum-page/curriculum-page.component').then(
        m => m.CurriculumPageComponent
      )
  },
  {
    path: '**',
    redirectTo: ''
  }
];
