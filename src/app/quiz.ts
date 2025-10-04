import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class QuizService {
  private questions: any[] = [];
  private currentIndex = 0;
  score = signal(0); // reactive score

  constructor(private http: HttpClient) {}

  /** Fetch questions from OpenTDB API */
  async loadQuestions(amount = 10) {
    try {
      const data: any = await firstValueFrom(
        this.http.get(`https://opentdb.com/api.php?amount=${amount}&category=9&difficulty=easy&type=multiple`)
      );

      console.log('API response:', data);

      if (!data.results || data.results.length === 0) {
        throw new Error('No questions returned from API');
      }

      this.questions = data.results.map((q: any) => {
        const choices = [...q.incorrect_answers];
        const answerIndex = Math.floor(Math.random() * 4);
        choices.splice(answerIndex, 0, q.correct_answer);

        // Decode HTML entities so "Ren&eacute;" becomes "René"
        const decode = (text: string) => {
          const txt = document.createElement('textarea');
          txt.innerHTML = text;
          return txt.value;
        };

        return {
          question: decode(q.question),
          choices: choices.map(decode),
          answer: answerIndex
        };
      });
    } catch (err) {
      console.warn('API failed, clearing questions', err);
      this.questions = [];
    }

    this.currentIndex = 0;
    this.score.set(0);
  }

  /** Returns the current question */
  getCurrentQuestion() {
    return this.questions[this.currentIndex];
  }

  /** Submits an answer and updates score */
  submitAnswer(choiceIndex: number): boolean {
    const current = this.questions[this.currentIndex];
    if (!current) return false;

    const isCorrect = choiceIndex === current.answer;
    if (isCorrect) this.score.update(s => s + 10);

    this.currentIndex++;
    return isCorrect;
  }

  /** Checks if more questions are left */
  hasMoreQuestions(maxQuestions: number) {
    return this.currentIndex < maxQuestions && this.currentIndex < this.questions.length;
  }

  /** Returns current score value */
  getScoreValue() {
    return this.score();
  }

  /** Fallback questions when API fails */
  async loadQuestionsFallback() {
    this.questions = [
      { question: '2 + 2 = ?', choices: ['1', '2', '3', '4'], answer: 3 },
      { question: 'Angular is a ___ framework?', choices: ['Backend', 'Frontend', 'Database', 'OS'], answer: 1 }
    ];
    this.currentIndex = 0;
    this.score.set(0);
  }
}
