package com.assignment.service_garageowner.controller;

import com.assignment.service_garageowner.dto.SMAddDTO;
import com.assignment.service_garageowner.dto.SMPwUpdDTO;
import com.assignment.service_garageowner.dto.SMUpdateDTO;
import com.assignment.service_garageowner.model.ServiceManager;
import com.assignment.service_garageowner.service.ServiceManagerService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;

@RestController
@RequestMapping("/api/servicemanager")
public class ServiceManagerController {

    @Autowired
    private ServiceManagerService serviceManagerService;

    @GetMapping("/profile")
    @PreAuthorize("hasAuthority('ServiceManager')")
    public ResponseEntity<Object> ServiceManagerProfile(Authentication authentication) {
        try {
            var response = new HashMap<String, Object>();
            Jwt jwt = (Jwt) authentication.getPrincipal();
            String email = jwt.getClaim("sub");
            response.put("Email", email);

            var ServiceManager = serviceManagerService.getSMByEmail(email);
            response.put("serviceManager", ServiceManager);

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid Token");
        }
    }

    @PostMapping("/add")
    @PreAuthorize("hasAuthority('SuperAdmin')")
    public ResponseEntity<Object> addServiceManager(@Valid @RequestBody SMAddDTO smAddDTO) {
        try {
            ServiceManager registeredServiceManager = serviceManagerService.saveServiceManager(smAddDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(registeredServiceManager);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Exception occured");
        }
    }


    @PutMapping("/update/{id}")
    @PreAuthorize("hasAuthority('ServiceManager')")
    public Object updateServiceManager(@PathVariable int id, @Valid @RequestBody SMUpdateDTO smUpdateDTO) {
        try {
            ServiceManager updatedServiceManager = serviceManagerService.updateServiceManager(id, smUpdateDTO);
            return ResponseEntity.ok(updatedServiceManager);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("An error occurred");
        }
    }


    @DeleteMapping("/delete/{id}")
    @PreAuthorize("hasAuthority('SuperAdmin')")
    public ResponseEntity<Object> deleteServiceManager(@PathVariable int id) {
        try {
            serviceManagerService.deleteServiceManager(id);
            return ResponseEntity.ok("Service Manager deleted successfully.");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Service Manager with ID " + id + " not found.");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Exception occured");
        }
    }

    @GetMapping("/getAllSM")
    @PreAuthorize("hasAuthority('SuperAdmin')")
    public ResponseEntity<Object> getServiceManager() {
        try{
            serviceManagerService.getAllServiceManagers();
            return ResponseEntity.ok(serviceManagerService.getAllServiceManagers());
        }
        catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Exception occured");
        }
    }

    @PutMapping("/updatepw/{id}")
    @PreAuthorize("hasAuthority('ServiceManager')")
    public ResponseEntity<Object> updateSMPassword(@PathVariable int id, @Valid @RequestBody SMPwUpdDTO smPwUpdDTO) {
        try {
            ServiceManager updatedSMPassword = serviceManagerService.updateSMPassword(id, smPwUpdDTO);
            return ResponseEntity.ok(updatedSMPassword);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("failure");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Exception occured");
        }
    }


}
