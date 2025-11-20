package com.assignment.service_garageowner.service;

import com.assignment.service_garageowner.model.TimeSlot;
import java.util.List;

public interface TimeSlotService {

    TimeSlot addTimeSlot(TimeSlot timeSlot);

    void deleteTimeSlot(int id);

    List<TimeSlot> getAllTimeSlots(int pageNumber, int pageSize);

    int getTotalTimeSlots();

    int getTotalTimeSlotsByDate(String date);

    TimeSlot getTimeSlot(String date, int time);

    List<TimeSlot> getTimeSlotByDate(String date);

    List<TimeSlot> getPageTimeslotByDate(String date, int pageNumber, int pageSize);

    void decrementCarCount(String date, int time);

    void incrementCarCount(String date, int time);
}
