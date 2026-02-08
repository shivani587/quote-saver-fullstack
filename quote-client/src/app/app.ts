import { Component } from '@angular/core';
import { Quotes } from './quotes/quotes'; // <--- IMPORT THE CHILD

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Quotes], // <--- TELL ANGULAR TO USE IT
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'quote-client';
}