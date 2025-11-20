package com.assignment.service_garageowner.repository;

import com.assignment.service_garageowner.model.Booking;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Integer> {
    List<Booking> findByCustomerId(int customerId);
    Page<Booking> findByDate(String date, Pageable pageable);
    int countByDate(String date);
}
