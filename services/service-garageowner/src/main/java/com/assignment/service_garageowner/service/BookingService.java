package com.assignment.service_garageowner.service;

import com.assignment.service_garageowner.model.Booking;

import java.util.List;
import java.util.Optional;

public interface BookingService {

    Booking addBooking(Booking booking);

    Optional<Booking> getBookingById(int id);

    List<Booking> getAllBookings(int pageNumber, int pageSize);

    int getTotalBookings();

    int getTotalBookingsByDate(String date);

    Booking updateBooking(int id, Booking booking);

    void deleteBooking(int id);

    void cancelBooking(int id, String email);

    void cancelBookingWE(int id);

    void confirmBooking(int id, String email);

    List<Booking> getBookingsByUserId(int userId);

    List<Booking> getBookingByDate(String date, int pageNumber, int pageSize);
}
