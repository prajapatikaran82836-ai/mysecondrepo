import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Student } from './student/student';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Student],
  templateUrl: './app.html',
  styleUrl: './app.css',
  styles : ['h2{ background-color : yellow  ;}'] 
})
export class App {
  protected readonly title = signal('WebApp1');
}
