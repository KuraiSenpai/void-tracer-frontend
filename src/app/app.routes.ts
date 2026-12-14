import { Routes } from '@angular/router';
import { TauSpy } from '@features/tau/components/spy/tau-spy';
import { App } from './app';
import { WorldState } from './features/world-state/world-state';

export const routes: Routes = [
  { path: 'live', component: WorldState },
  { path: 'tau-spy', component: TauSpy },
  { path: 'colors', component: App },

  { path: '**', redirectTo: '' },
];
