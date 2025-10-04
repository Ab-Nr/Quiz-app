import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { QuizService } from '../quiz';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game.html',
  styleUrls: ['./game.css']
})
export class GameComponent implements OnInit {
  loading = true;
  currentQuestion: any = null;
  currentChoices: string[] = [];
  questionCounter = 0;
  MAX_QUESTIONS = 3;
  selectedIndex: number | null = null;
  lastWasCorrect = false;

  // ✅ Add ChangeDetectorRef
  private cdr = inject(ChangeDetectorRef);

  constructor(public quizService: QuizService, private router: Router) {}

  async ngOnInit() {
    this.loading = true;
    this.cdr.detectChanges(); // 🔥 force initial update

    try {
      await this.quizService.loadQuestions(10);

      if (!this.quizService.getCurrentQuestion()) {
        console.warn('No questions from API, using fallback.');
        await this.quizService.loadQuestionsFallback();
      }

      this.getNewQuestion();
      this.loading = false; // ✅ hide loader
      this.cdr.detectChanges(); // 🔥 tell Angular to refresh UI
    } catch (err) {
      console.error('Failed to load questions', err);
      await this.quizService.loadQuestionsFallback();
      this.getNewQuestion();
      this.loading = false;
      this.cdr.detectChanges(); // 🔥 ensure refresh even on error
    }
  }

  get progressPercent(): number {
    return (this.questionCounter / this.MAX_QUESTIONS) * 100;
  }

  getNewQuestion() {
    if (!this.quizService.hasMoreQuestions(this.MAX_QUESTIONS)) {
      localStorage.setItem('mostrecentScore', String(this.quizService.getScoreValue()));
      this.router.navigate(['/end']);
      return;
    }

    const next = this.quizService.getCurrentQuestion();
    if (!next) {
      console.warn('getCurrentQuestion returned undefined.');
      return;
    }

    this.currentQuestion = next;
    this.currentChoices = this.currentQuestion.choices;
    this.questionCounter++;
    this.selectedIndex = null;
    this.lastWasCorrect = false;
    this.cdr.detectChanges(); // ✅ force UI refresh for new question
  }

  selectChoice(i: number) {
    if (this.selectedIndex !== null) return;

    this.selectedIndex = i;
    this.lastWasCorrect = this.quizService.submitAnswer(i);
    this.cdr.detectChanges(); // 🔥 update highlight immediately

    setTimeout(() => {
      this.getNewQuestion();
      this.cdr.detectChanges(); // ✅ ensure UI updates again
    }, 1000);
  }
}
