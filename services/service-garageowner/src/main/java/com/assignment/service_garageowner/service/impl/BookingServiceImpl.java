package com.assignment.service_garageowner.service.impl;

import com.assignment.service_garageowner.producer.KafkaProducerService;
import com.assignment.service_garageowner.repository.BookingRepository;
import com.assignment.service_garageowner.model.Booking;
import com.assignment.service_garageowner.service.BookingService;
import com.assignment.service_garageowner.service.TimeSlotService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;
import java.util.Optional;

@Service
public class BookingServiceImpl implements BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private TimeSlotService timeSlotService;

    @Autowired
    private KafkaProducerService kafkaProducerService;

    @Override
    public Booking addBooking(Booking booking) {
        Booking savedBooking = bookingRepository.save(booking);
        try {
            timeSlotService.decrementCarCount(booking.getDate(), booking.getTime());
        } catch (Exception e) {
            bookingRepository.delete(savedBooking);
            throw new RuntimeException("Failed to decrement car count: " + e.getMessage(), e); // Rethrow the exception
        }
        return savedBooking;
    }

    @Override
    public Optional<Booking> getBookingById(int id) {
        if (!bookingRepository.existsById(id)) {
            throw new IllegalArgumentException("Booking with ID " + id + " does not exist");
        }
        return bookingRepository.findById(id);
    }

    @Override
    public List<Booking> getAllBookings(int pageNumber, int pageSize) {
        PageRequest pageRequest = PageRequest.of(pageNumber - 1, pageSize);
        Page<Booking> page = bookingRepository.findAll(pageRequest);
        return page.getContent();
    }

    @Override
    public int getTotalBookings() {
        return (int) bookingRepository.count();
    }

    @Override
    public int getTotalBookingsByDate(String date) {
        return bookingRepository.countByDate(date);
    }

    @Override
    public Booking updateBooking(int id, Booking booking) {
        if (!bookingRepository.existsById(id)) {
            throw new IllegalArgumentException("Booking with ID " + id + " does not exist");
        }

        Booking updbooking = bookingRepository.findById(id).orElseThrow(() -> new RuntimeException("Booking not found"));

        updbooking.setCarId(booking.getCarId());
        updbooking.setCustomerId(booking.getCustomerId());
        updbooking.setDate(booking.getDate());
        updbooking.setTime(booking.getTime());
        updbooking.setDescription(booking.getDescription());
        updbooking.setStatus(booking.getStatus());

        return bookingRepository.save(updbooking);
    }

    @Override
    public void deleteBooking(int id) {
        Optional<Booking> bookingOptional = getBookingById(id);
        if (bookingOptional.isEmpty()) {
            throw new IllegalArgumentException("Booking with ID " + id + " does not exist");
        }
        Booking booking = bookingOptional.get();
        if (!Objects.equals(booking.getStatus(), "Pending")) {
            bookingRepository.deleteById(id);
        } else {
            throw new IllegalArgumentException("Booking with ID " + id + " should be cancelled before deletion");
        }
    }

    @Override
    public void cancelBooking(int id, String email) {
        Optional<Booking> bookingOptional = getBookingById(id);
        if (bookingOptional.isEmpty()) {
            throw new IllegalArgumentException("Booking with ID " + id + " does not exist");
        }
        Booking booking = bookingOptional.get();
        if ("Pending".equals(booking.getStatus()) || "Confirmed".equals(booking.getStatus())) {
            booking.setStatus("Cancelled");
            bookingRepository.save(booking);
            timeSlotService.incrementCarCount(booking.getDate(), booking.getTime());
            kafkaProducerService.sendBookingStatus(email, "Cancelled", "Cancelled");
        } else {
            throw new IllegalArgumentException("Booking with ID " + id + " has already cancelled");
        }
    }

    @Override
    public void cancelBookingWE(int id) {
        Optional<Booking> bookingOptional = getBookingById(id);
        if (bookingOptional.isEmpty()) {
            throw new IllegalArgumentException("Booking with ID " + id + " does not exist");
        }
        Booking booking = bookingOptional.get();
        if ("Pending".equals(booking.getStatus()) || "Confirmed".equals(booking.getStatus())) {
            booking.setStatus("Cancelled");
            bookingRepository.save(booking);
            timeSlotService.incrementCarCount(booking.getDate(), booking.getTime());
        } else {
            throw new IllegalArgumentException("Booking with ID " + id + " has already cancelled");
        }
    }

    @Override
    public void confirmBooking(int id, String email) {
        Optional<Booking> bookingOptional = getBookingById(id);
        if (bookingOptional.isEmpty()) {
            throw new IllegalArgumentException("Booking with ID " + id + " does not exist");
        }
        Booking booking = bookingOptional.get();
        if(Objects.equals(booking.getStatus(), "Pending")) {
            booking.setStatus("Confirmed");
            bookingRepository.save(booking);
            kafkaProducerService.sendBookingStatus(email, "Confirmed", "Confirmed");
        } else {
            throw new IllegalArgumentException("Booking with ID " + id + " has already confirmed");
        }
    }

    @Override
    public List<Booking> getBookingsByUserId(int userId) {
        return bookingRepository.findByCustomerId(userId);
    }

    @Override
    public List<Booking> getBookingByDate(String date, int pageNumber, int pageSize){
        PageRequest pageRequest = PageRequest.of(pageNumber - 1, pageSize);
        Page<Booking> page = bookingRepository.findByDate(date,pageRequest);
        return page.getContent();
    }
}
