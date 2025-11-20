package com.assignment.service_garageowner.controller;

import com.assignment.service_garageowner.dto.LoginDTO;
import com.assignment.service_garageowner.model.ServiceManager;
import com.assignment.service_garageowner.model.SuperAdmin;
import com.assignment.service_garageowner.service.ServiceManagerService;
import com.assignment.service_garageowner.service.SuperAdminService;
import com.assignment.service_garageowner.util.TokenCreation;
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
    private SuperAdminService superAdminService;

    @Autowired
    private ServiceManagerService serviceManagerService;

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
                    .anyMatch(a -> a.getAuthority().equals("SuperAdmin"))) {
                SuperAdmin superAdmin = superAdminService.getSAByEmail(loginDTO.getEmail());
                jwtToken = tokenCreation.createJwtToken(superAdmin.getEmail(), superAdmin.getRole());
            } else if (authentication.getAuthorities().stream()
                    .anyMatch(a -> a.getAuthority().equals("ServiceManager"))) {
                ServiceManager serviceManager = serviceManagerService.getSMByEmail(loginDTO.getEmail());
                jwtToken = tokenCreation.createJwtToken(serviceManager.getEmail(), serviceManager.getRole());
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
