import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { MovieCard } from './app/movie-card/movie-card';
import { MovieTitle } from './app/movie-title/movie-title';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
