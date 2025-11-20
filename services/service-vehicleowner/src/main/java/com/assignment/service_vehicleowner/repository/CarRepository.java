package com.assignment.service_vehicleowner.repository;

import com.assignment.service_vehicleowner.model.Car;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface CarRepository extends JpaRepository<Car, Long> {
    List<Car> findByCustomerId(int customerId);

    @Modifying
    @Transactional
    @Query("DELETE FROM Car c WHERE c.customer.id = :customerId")
    void deleteByCustomerId(int customerId);
}
