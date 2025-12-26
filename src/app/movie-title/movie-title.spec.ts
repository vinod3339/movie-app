import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieTitle } from './movie-title';

describe('MovieTitle', () => {
  let component: MovieTitle;
  let fixture: ComponentFixture<MovieTitle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieTitle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieTitle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
