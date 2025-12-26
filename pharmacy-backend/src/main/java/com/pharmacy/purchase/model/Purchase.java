package com.pharmacy.purchase.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "purchases")
public class Purchase {

    @Id
    private String id;
    private String medicineId;
    private int quantity;
    private String customerName;

    public String getMedicineId() { return medicineId; }
    public int getQuantity() { return quantity; }
}
