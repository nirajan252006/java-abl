package com.pharmacy.medicine.service;

import com.pharmacy.medicine.model.Medicine;
import com.pharmacy.medicine.repository.MedicineRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MedicineService {

    private final MedicineRepository repository;

    public MedicineService(MedicineRepository repository) {
        this.repository = repository;
    }

    // CREATE
    public Medicine addMedicine(Medicine medicine) {
        return repository.save(medicine);
    }

    // READ ALL
    public List<Medicine> getAllMedicines() {
        return repository.findAll();
    }

    // UPDATE
    public Medicine updateMedicine(String id, Medicine medicine) {
        Medicine existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Medicine not found"));

        existing.setName(medicine.getName());
        existing.setCategory(medicine.getCategory());
        existing.setPrice(medicine.getPrice());
        existing.setStock(medicine.getStock());
        existing.setExpiryDate(medicine.getExpiryDate());

        return repository.save(existing);
    }

    // DELETE
    public void deleteMedicine(String id) {
        repository.deleteById(id);
    }
}
