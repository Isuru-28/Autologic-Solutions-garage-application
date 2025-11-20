package com.assignment.service_garageowner.repository;

import com.assignment.service_garageowner.model.SuperAdmin;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SuperAdminRepository extends JpaRepository<SuperAdmin, Integer> {
    SuperAdmin findByEmail(String email);
    boolean existsByEmail(String email);
}
