package com.pharmacy.purchase.model;

import lombok.AllArgsConstructor; // Required
import lombok.Data;            // Required
import lombok.NoArgsConstructor;   // Required to fix "Action failed"
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "purchases")
public class Purchase {
    @Id
    private String id;
    private String supplierName; 
    private String invoiceNo;    
    private String date;         
    private Double totalAmount;  
    private String status;       
}