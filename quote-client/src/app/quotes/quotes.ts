import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-quotes', // <--- This name MUST match the tag in app.html
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './quotes.html',
  styleUrls: ['./quotes.css']
})
export class Quotes implements OnInit {
  // Data
  quotes: any[] = [];
  newQuote = { text: '', author: '' };
  
  // Backend URL
  apiUrl = 'http://localhost:8080/api/quotes';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.getAllQuotes();
  }

  // 1. Get
  getAllQuotes() {
    this.http.get<any[]>(this.apiUrl).subscribe(data => {
      this.quotes = data;
    });
  }

  // 2. Save
  saveQuote() {
    if (this.newQuote.text && this.newQuote.author) {
      this.http.post(this.apiUrl, this.newQuote).subscribe(() => {
        this.getAllQuotes();
        this.newQuote = { text: '', author: '' };
      });
    }
  }

  // 3. Delete (This was missing!)
  deleteQuote(id: number) {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
      this.getAllQuotes();
    });
  }
}