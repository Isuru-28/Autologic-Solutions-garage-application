package com.assignment.service_garageowner.repository;

import com.assignment.service_garageowner.model.ServiceManager;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ServiceManagerRepository extends JpaRepository<ServiceManager, Integer> {
    ServiceManager findByEmail(String email);
    boolean existsByEmail(String email);
    List<ServiceManager> findByRole(String role);
}
