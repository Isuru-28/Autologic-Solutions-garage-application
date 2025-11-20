package com.assignment.service_vehicleowner.validation;

import com.assignment.service_vehicleowner.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component
public class Validations {

    @Autowired
    private CustomerRepository customerRepository;

    public void validateCusEmail(String email) {
        if (customerRepository.existsByEmail(email)) {
            throw new IllegalArgumentException("Email already in use");
        }
    }

    public void validatePassword(String password) {
        if (password.length() < 8) {
            throw new IllegalArgumentException("Password must be at least 8 characters long");
        }
    }

    public void validatePhoneNumber(String phone) {
        if (phone.length() != 10) {
            throw new IllegalArgumentException("Phone number must be exactly 10 digits");
        }
    }
}
