package com.pharmacy.medicine.controller;

import com.pharmacy.medicine.model.Medicine;
import com.pharmacy.medicine.service.MedicineService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/api/medicines")
@CrossOrigin(origins = "http://localhost:3000")
public class MedicineController {

    private final MedicineService medicineService;

    public MedicineController(MedicineService medicineService) {
        this.medicineService = medicineService;
    }

    /* ---------------- GET ALL MEDICINES ---------------- */
    @GetMapping
    public List<Medicine> getAllMedicines() {
        return medicineService.getAllMedicines();
    }

    /* ---------------- ADD MEDICINE ---------------- */
    @PostMapping
    public Medicine addMedicine(@RequestBody Medicine medicine) {
        return medicineService.addMedicine(medicine);
    }

    /* ---------------- DELETE MEDICINE ---------------- */
    @DeleteMapping("/{id}")
    public void deleteMedicine(@PathVariable String id) {
        medicineService.deleteMedicine(id);
    }

    /* ---------------- UPDATE MEDICINE ---------------- */
    @PutMapping("/{id}")
    public Medicine update(@PathVariable String id, @RequestBody Medicine medicine) {
        return medicineService.updateMedicine(id, medicine);
    }
}
