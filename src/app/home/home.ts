import { Component } from '@angular/core';
import { ApiInfoCard } from '../api-info-card/api-info-card';
import { JokesCard } from '../jokes-card/jokes-card';

@Component({
  selector: 'app-home',
  imports: [ApiInfoCard, JokesCard],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
