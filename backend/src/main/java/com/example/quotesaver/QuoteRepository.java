package com.example.quotesaver;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface QuoteRepository extends JpaRepository<Quote, Long> {
    // This empty interface gives us all the magic methods like .save(), .findAll(), etc.
}