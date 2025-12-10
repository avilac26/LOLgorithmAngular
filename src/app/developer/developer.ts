import { Component } from '@angular/core';
import { DeveloperInfoCard } from '../developer-info-card/developer-info-card';
import { AboutInfoCard } from '../about-info-card/about-info-card';
import { SkillsInfoCard } from '../skills-info-card/skills-info-card';

@Component({
  selector: 'app-developer',
  imports: [DeveloperInfoCard, AboutInfoCard, SkillsInfoCard],
  templateUrl: './developer.html',
  styleUrl: './developer.css'
})
export class Developer {

}
