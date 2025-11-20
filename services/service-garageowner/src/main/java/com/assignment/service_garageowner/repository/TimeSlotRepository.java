package com.assignment.service_garageowner.repository;

import com.assignment.service_garageowner.model.TimeSlot;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TimeSlotRepository extends JpaRepository<TimeSlot, Integer> {
    TimeSlot findByTimeAndDate(int time, String date);
    List<TimeSlot> findByDate(String date);
    Page<TimeSlot> findByDate(String date, Pageable pageable);
    int countByDate(String date);
}
