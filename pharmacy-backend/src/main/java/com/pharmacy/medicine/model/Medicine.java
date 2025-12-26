package com.pharmacy.medicine.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;

@Document(collection = "medicines")
public class Medicine {

    @Id
    private String id;
    private String name;
    private String category;
    private double price;
    private int stock;
    private LocalDate expiryDate;

    // No-arg constructor (required by some frameworks)
    public Medicine() {}

    // All-args constructor (optional, handy for tests)
    public Medicine(String id, String name, String category, double price, int stock, LocalDate expiryDate) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.price = price;
        this.stock = stock;
        this.expiryDate = expiryDate;
    }

    // Getters
    public String getId() { return id; }
    public String getName() { return name; }
    public String getCategory() { return category; }
    public double getPrice() { return price; }
    public int getStock() { return stock; }
    public LocalDate getExpiryDate() { return expiryDate; }

    // Setters (ADDING THESE FIXES YOUR CURRENT ERRORS)
    public void setId(String id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setCategory(String category) { this.category = category; }
    public void setPrice(double price) { this.price = price; }
    public void setStock(int stock) { this.stock = stock; }
    public void setExpiryDate(LocalDate expiryDate) { this.expiryDate = expiryDate; }
}
