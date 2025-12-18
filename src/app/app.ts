import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  // template: `
  //    <main>
  //      <h1>Movie-App</h1>
  //    </main>`,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('movie-app');
}
