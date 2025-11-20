package com.assignment.service_garageowner.validation;

import com.assignment.service_garageowner.repository.ServiceManagerRepository;
import com.assignment.service_garageowner.repository.SuperAdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component
public class Validations {

    @Autowired
    private SuperAdminRepository superAdminRepository;

    @Autowired
    private ServiceManagerRepository serviceManagerRepository;

    public void validateSAEmail(String email) {
        if (superAdminRepository.existsByEmail(email)) {
            throw new IllegalArgumentException("Email already in use");
        }
    }

    public void validateSMEmail(String email) {
        if (serviceManagerRepository.existsByEmail(email)) {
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
