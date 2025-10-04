// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { GameComponent } from './game/game';
import { EndComponent } from './end/end';
import { HighscoresComponent } from './highscores/highscores';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'game', component: GameComponent },
  { path: 'end', component: EndComponent },
  { path: 'highscores', component: HighscoresComponent },
  { path: '**', redirectTo: '' }
];
