import type { Routes } from '@angular/router';

export const TYPING_TEST_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/typing-test/typing-test').then((m) => m.TypingTest),
  },
];
