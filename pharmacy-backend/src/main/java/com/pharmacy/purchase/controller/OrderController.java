package com.pharmacy.purchase.controller;

import com.pharmacy.medicine.model.Medicine;
import com.pharmacy.medicine.repository.MedicineRepository;
import com.pharmacy.purchase.model.Order;
import com.pharmacy.purchase.repository.OrderRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin
public class OrderController {

    private final OrderRepository orderRepo;
    private final MedicineRepository medicineRepo;

    public OrderController(OrderRepository orderRepo, MedicineRepository medicineRepo) {
        this.orderRepo = orderRepo;
        this.medicineRepo = medicineRepo;
    }

    @PostMapping
    public Order placeOrder(@RequestBody Order order) {

        // 🔥 UPDATE STOCK
        order.getItems().forEach(item -> {
            Medicine med = medicineRepo.findById(item.getMedicineId())
                    .orElseThrow(() -> new RuntimeException("Medicine not found"));

            if (med.getStock() < item.getQuantity()) {
                throw new RuntimeException("Insufficient stock");
            }

            med.setStock(med.getStock() - item.getQuantity());
            medicineRepo.save(med);
        });

        return orderRepo.save(order);
    }

    @GetMapping("/customer/{id}")
    public Object getCustomerOrders(@PathVariable String id) {
        return orderRepo.findByCustomerId(id);
    }
}
