import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MovieTitle } from './movie-title/movie-title';
import { MovieCard } from './movie-card/movie-card';
@Component({
  selector: 'app-root',
  imports: [MovieTitle, MovieCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('movie-app');
}
