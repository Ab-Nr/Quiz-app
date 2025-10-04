// src/app/highscores/highscores.component.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-highscores',
  standalone: true,
  imports: [RouterLink, NgFor],
  templateUrl: './highscores.html',
  styleUrls: ['./highscores.css']
})
export class HighscoresComponent {
  highScores = JSON.parse(localStorage.getItem('highScores') || '[]');
}
