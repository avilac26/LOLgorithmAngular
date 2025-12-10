import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkillsInfoCard } from './skills-info-card';

describe('SkillsInfoCard', () => {
  let component: SkillsInfoCard;
  let fixture: ComponentFixture<SkillsInfoCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillsInfoCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkillsInfoCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
