package com.pharmacy.medicine.service;

import com.pharmacy.medicine.model.Medicine;
import com.pharmacy.medicine.repository.MedicineRepository;
import com.pharmacy.notification.controller.NotificationController;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MedicineService {

    private final MedicineRepository repository;
    private final NotificationController notificationController;

    public MedicineService(
            MedicineRepository repository,
            NotificationController notificationController
    ) {
        this.repository = repository;
        this.notificationController = notificationController;
    }

    // CREATE
    public Medicine addMedicine(Medicine medicine) {
        Medicine saved = repository.save(medicine);

        // 🔔 LOW STOCK NOTIFICATION
        if (saved.getStock() < 10) {
            notificationController.sendNotification(
                    "⚠ Low stock: " + saved.getName()
            );
        }

        return saved;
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

        Medicine updated = repository.save(existing);

        // 🔔 LOW STOCK NOTIFICATION
        if (updated.getStock() < 10) {
            notificationController.sendNotification(
                    "⚠ Low stock: " + updated.getName()
            );
        }

        return updated;
    }

    // DELETE
    public void deleteMedicine(String id) {
        repository.deleteById(id);
    }
}