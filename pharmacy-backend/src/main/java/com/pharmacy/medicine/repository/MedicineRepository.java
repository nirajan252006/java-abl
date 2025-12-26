package com.pharmacy.medicine.repository;

import com.pharmacy.medicine.model.Medicine;

import java.time.LocalDate;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

public interface MedicineRepository extends MongoRepository<Medicine, String> {
long countByStockLessThan(int stock);

@Query("{ expiryDate: { $lte: ?0 } }")
long countExpiringSoon(LocalDate date);
}
