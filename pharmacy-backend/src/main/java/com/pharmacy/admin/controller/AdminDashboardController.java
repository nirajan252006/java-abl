package com.pharmacy.admin.controller;

import com.pharmacy.medicine.repository.MedicineRepository;
import com.pharmacy.purchase.repository.PurchaseRepository;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate; // Added this import
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin
public class AdminDashboardController {

    private final MedicineRepository medicineRepo;
    private final PurchaseRepository purchaseRepo;

    public AdminDashboardController(MedicineRepository medicineRepo,
                                    PurchaseRepository purchaseRepo) {
        this.medicineRepo = medicineRepo;
        this.purchaseRepo = purchaseRepo;
    }

    @GetMapping("/dashboard")
    public Map<String, Object> getDashboardStats() {

        Map<String, Object> stats = new HashMap<>();

        stats.put("totalMedicines", medicineRepo.count());
        stats.put("lowStock", medicineRepo.countByStockLessThan(10));
        
        // FIXED: Added LocalDate.now() as an argument
        stats.put("salesToday", purchaseRepo.getTodaySalesTotal(LocalDate.now()));
        stats.put("expiringSoon", medicineRepo.countExpiringSoon(LocalDate.now()));

        return stats;
    }
}