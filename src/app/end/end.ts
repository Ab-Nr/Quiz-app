// src/app/end/end.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-end',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './end.html',
  styleUrls: ['./end.css']
})
export class EndComponent {
  username = '';
  mostRecentScore = localStorage.getItem('mostrecentScore') || '0';

  constructor(private router: Router) {}

  saveHighScore() {
    const highScores = JSON.parse(localStorage.getItem('highScores') || '[]');
    highScores.push({ name: this.username, score: Number(this.mostRecentScore) });
    highScores.sort((a: any, b: any) => b.score - a.score);
    highScores.splice(5);
    localStorage.setItem('highScores', JSON.stringify(highScores));
    this.router.navigate(['/highscores']);
  }
}
