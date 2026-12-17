import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./features/typing-test/typing-test.routes').then(
        (m) => m.TYPING_TEST_ROUTES,
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
