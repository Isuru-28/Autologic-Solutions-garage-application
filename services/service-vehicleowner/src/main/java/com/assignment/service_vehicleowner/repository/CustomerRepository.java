package com.assignment.service_vehicleowner.repository;

import com.assignment.service_vehicleowner.model.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerRepository extends JpaRepository<Customer, Integer> {
    Customer findByEmail(String email);
    boolean existsByEmail(String email);
}
