import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JokesCard } from './jokes-card';

describe('JokesCard', () => {
  let component: JokesCard;
  let fixture: ComponentFixture<JokesCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JokesCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JokesCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
