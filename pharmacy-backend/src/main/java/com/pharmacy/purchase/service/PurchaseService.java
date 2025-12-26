package com.pharmacy.purchase.service;

import com.pharmacy.purchase.model.Purchase;
import com.pharmacy.purchase.repository.PurchaseRepository;
import com.pharmacy.medicine.model.Medicine;
import com.pharmacy.medicine.repository.MedicineRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PurchaseService {

    private final PurchaseRepository purchaseRepository;
    private final MedicineRepository medicineRepository;

    public PurchaseService(PurchaseRepository purchaseRepository,
                           MedicineRepository medicineRepository) {
        this.purchaseRepository = purchaseRepository;
        this.medicineRepository = medicineRepository;
    }

    public Purchase addPurchase(Purchase purchase) {
        Medicine medicine = medicineRepository.findById(purchase.getMedicineId())
                .orElseThrow(() -> new RuntimeException("Medicine not found"));

        if (medicine.getStock() < purchase.getQuantity()) {
            throw new RuntimeException("Insufficient stock");
        }

        medicine.setStock(medicine.getStock() - purchase.getQuantity());
        medicineRepository.save(medicine);

        return purchaseRepository.save(purchase);
    }

    public List<Purchase> getAllPurchases() {
        return purchaseRepository.findAll();
    }
}
