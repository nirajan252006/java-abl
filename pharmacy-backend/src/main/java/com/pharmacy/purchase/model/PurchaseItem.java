package com.pharmacy.purchase.model;

import lombok.Data;

@Data
public class PurchaseItem {
    private String medicineId;
    private String medicineName;
    private int quantity;
    private double price;
}
