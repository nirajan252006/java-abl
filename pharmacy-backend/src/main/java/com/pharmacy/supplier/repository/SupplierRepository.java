package com.pharmacy.supplier.repository;

import com.pharmacy.supplier.model.Supplier;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface SupplierRepository extends MongoRepository<Supplier, String> {
}