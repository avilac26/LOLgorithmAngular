import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutInfoCard } from './about-info-card';

describe('AboutInfoCard', () => {
  let component: AboutInfoCard;
  let fixture: ComponentFixture<AboutInfoCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutInfoCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutInfoCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
