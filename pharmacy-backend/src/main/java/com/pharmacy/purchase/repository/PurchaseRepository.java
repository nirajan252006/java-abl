package com.pharmacy.purchase.repository;

import com.pharmacy.purchase.model.Purchase;

import java.time.LocalDate;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

public interface PurchaseRepository extends MongoRepository<Purchase, String> {
@Query("{ date: { $gte: ?0 } }")
double getTodaySalesTotal(LocalDate today);


}
