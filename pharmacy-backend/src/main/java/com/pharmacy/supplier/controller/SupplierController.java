package com.pharmacy.supplier.controller;

import com.pharmacy.supplier.model.Supplier;
import com.pharmacy.supplier.repository.SupplierRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/suppliers")
@CrossOrigin(origins = "http://localhost:3000")
public class SupplierController {

    private final SupplierRepository repo;

    public SupplierController(SupplierRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Supplier> getAll() {
        return repo.findAll();
    }

    @PostMapping
    public Supplier add(@RequestBody Supplier s) {
        return repo.save(s);
    }

    @PutMapping("/{id}")
    public Supplier update(@PathVariable String id, @RequestBody Supplier s) {
        s.setId(id);
        return repo.save(s);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable String id) {
        repo.deleteById(id);
    }
}