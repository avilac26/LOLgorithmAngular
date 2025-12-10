import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApiInfoCard } from './api-info-card';

describe('ApiInfoCard', () => {
  let component: ApiInfoCard;
  let fixture: ComponentFixture<ApiInfoCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApiInfoCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApiInfoCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
