package com.example.quotesaver;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quotes")
@CrossOrigin(origins = "http://localhost:4200") // Connects to Angular
public class QuoteController {

    @Autowired
    private QuoteRepository quoteRepository;

    // 1. GET all quotes
    @GetMapping
    public List<Quote> getAllQuotes() {
        return quoteRepository.findAll();
    }

    // 2. POST (Save) a new quote
    @PostMapping
    public Quote createQuote(@RequestBody Quote quote) {
        return quoteRepository.save(quote);
    }

    // 3. DELETE a quote by ID (NEW)
    @DeleteMapping("/{id}")
    public void deleteQuote(@PathVariable Long id) {
        quoteRepository.deleteById(id);
    }
}