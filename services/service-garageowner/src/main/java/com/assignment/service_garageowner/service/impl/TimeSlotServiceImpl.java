package com.assignment.service_garageowner.service.impl;

import com.assignment.service_garageowner.model.TimeSlot;
import com.assignment.service_garageowner.repository.TimeSlotRepository;
import com.assignment.service_garageowner.service.TimeSlotService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TimeSlotServiceImpl implements TimeSlotService {

    @Autowired
    private TimeSlotRepository timeSlotRepository;

    @Override
    public TimeSlot addTimeSlot(TimeSlot timeSlot) {
        return timeSlotRepository.save(timeSlot);
    }

    @Override
    public void deleteTimeSlot(int id) {
        if (!timeSlotRepository.existsById(id)) {
            throw new IllegalArgumentException("TimeSlot with id " + id + " does not exist");
        }
        timeSlotRepository.deleteById(id);
    }

    @Override
    public List<TimeSlot> getAllTimeSlots(int pageNumber, int pageSize) {
        PageRequest pageRequest = PageRequest.of(pageNumber - 1, pageSize);
        Page<TimeSlot> page = timeSlotRepository.findAll(pageRequest);
        return page.getContent();
    }

    @Override
    public int getTotalTimeSlots() {
        return (int) timeSlotRepository.count();
    }

    public int getTotalTimeSlotsByDate(String date) {
        return timeSlotRepository.countByDate(date);
    }

    @Override
    public TimeSlot getTimeSlot(String date, int time) {
        return timeSlotRepository.findByTimeAndDate(time, date);
    }

    @Override
    public List<TimeSlot> getTimeSlotByDate(String date) {
        return timeSlotRepository.findByDate(date);
    }

    @Override
    public List<TimeSlot> getPageTimeslotByDate(String date, int pageNumber, int pageSize){
        PageRequest pageRequest = PageRequest.of(pageNumber - 1, pageSize);
        Page<TimeSlot> page = timeSlotRepository.findByDate(date, pageRequest);
        return page.getContent();
    }

    @Override
    public void decrementCarCount(String date, int time) {
        TimeSlot timeSlot = timeSlotRepository.findByTimeAndDate(time, date);
        if (timeSlot == null) {
            throw new IllegalArgumentException("TimeSlot not found for date " + date + " and time " + time);
        }

        int currentCount = timeSlot.getCarCount();
        if (currentCount > 0) {
            timeSlot.setCarCount(currentCount - 1);
            timeSlotRepository.save(timeSlot);
        } else {
            throw new IllegalArgumentException("No more Bookings");
        }
    }

    @Override
    public void incrementCarCount(String date, int time) {
        TimeSlot timeSlot = timeSlotRepository.findByTimeAndDate(time, date);
        if (timeSlot == null) {
            throw new IllegalArgumentException("TimeSlot not found for date " + date + " and time " + time);
        }

        int currentCount = timeSlot.getCarCount();
        if (currentCount < 5) {
            timeSlot.setCarCount(currentCount + 1);
            timeSlotRepository.save(timeSlot);
        } else {
            throw new IllegalArgumentException("No more cancellations");
        }
    }
}
