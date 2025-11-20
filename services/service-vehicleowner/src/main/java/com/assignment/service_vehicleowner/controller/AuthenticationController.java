package com.assignment.service_vehicleowner.controller;

import com.assignment.service_vehicleowner.dto.LoginDTO;
import com.assignment.service_vehicleowner.model.Customer;
import com.assignment.service_vehicleowner.service.CustomerService;
import com.assignment.service_vehicleowner.util.TokenCreation;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
public class AuthenticationController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private TokenCreation tokenCreation;

    @Autowired
    private CustomerService customerService;

    @PostMapping("/api/auth/login")
    public ResponseEntity<Object> login(@RequestBody LoginDTO loginDTO) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            loginDTO.getEmail(),
                            loginDTO.getPassword())
            );

            String jwtToken;
            Map<String, Object> response = new HashMap<>();

            if (authentication.getAuthorities().stream()
                    .anyMatch(a -> a.getAuthority().equals("Customer"))) {
                Customer customer = customerService.getCusByEmail(loginDTO.getEmail());
                jwtToken = tokenCreation.createJwtToken(customer.getEmail(), customer.getRole());
            } else {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid user role");
            }

            response.put("token", jwtToken);
            return ResponseEntity.ok(response);

        } catch (AuthenticationException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid login credentials");
        }
    }
}
