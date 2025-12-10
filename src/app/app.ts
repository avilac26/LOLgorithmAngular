import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './home/home';
import { Developer } from './developer/developer';
import { Navbar } from './navbar/navbar';
import { ApiInfoCard } from './api-info-card/api-info-card';
import { JokesCard } from './jokes-card/jokes-card';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, Developer, Navbar, ApiInfoCard, JokesCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tarea5Angular');
}
