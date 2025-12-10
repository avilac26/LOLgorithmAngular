import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeveloperInfoCard } from './developer-info-card';

describe('DeveloperInfoCard', () => {
  let component: DeveloperInfoCard;
  let fixture: ComponentFixture<DeveloperInfoCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeveloperInfoCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeveloperInfoCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
