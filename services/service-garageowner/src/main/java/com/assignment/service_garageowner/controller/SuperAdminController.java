package com.assignment.service_garageowner.controller;

import com.assignment.service_garageowner.dto.SARegisterDTO;
import com.assignment.service_garageowner.model.SuperAdmin;
import com.assignment.service_garageowner.service.SuperAdminService;
import com.assignment.service_garageowner.util.TokenCreation;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;

@RestController
@RequestMapping("/api/superadmin")
public class SuperAdminController {

    @Autowired
    private SuperAdminService superAdminService;

    @Autowired
    private TokenCreation tokenCreation;

    @GetMapping("/profile")
    @PreAuthorize("hasAuthority('SuperAdmin')")
    public ResponseEntity<Object> superAdminProfile(Authentication authentication) {
        try {
            var response = new HashMap<String, Object>();
            Jwt jwt = (Jwt) authentication.getPrincipal();
            String email = jwt.getClaim("sub");
            response.put("Email", email);

            var SuperAdmin = superAdminService.getSAByEmail(email);
            response.put("superAdmin", SuperAdmin);

            return ResponseEntity.ok(response);
        }
        catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid Token");
        }
    }

    @PostMapping("/register")
    public ResponseEntity<Object> registerSuperAdmin(@Valid @RequestBody SARegisterDTO saRegisterDTO) {
        try {
            SuperAdmin registeredSuperAdmin = superAdminService.saveSuperAdmin(saRegisterDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(registeredSuperAdmin);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

}
