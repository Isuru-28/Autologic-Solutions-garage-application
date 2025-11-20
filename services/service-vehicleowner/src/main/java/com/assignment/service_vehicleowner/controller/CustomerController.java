package com.assignment.service_vehicleowner.controller;

import com.assignment.service_vehicleowner.dto.CusPwUpdDTO;
import com.assignment.service_vehicleowner.dto.CustomerRegisterDTO;
import com.assignment.service_vehicleowner.dto.CustomerUpdateDTO;
import com.assignment.service_vehicleowner.model.Customer;
import com.assignment.service_vehicleowner.service.CustomerService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;

@RestController
@RequestMapping("/api/customer")
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    @GetMapping("/profile")
    @PreAuthorize("hasAuthority('Customer')")
    public ResponseEntity<Object> CustomerProfile(Authentication authentication) {
        try {
            var response = new HashMap<String, Object>();
            Jwt jwt = (Jwt) authentication.getPrincipal();
            String email = jwt.getClaim("sub");
            response.put("Email", email);

            var customer = customerService.getCusByEmail(email);
            response.put("customer", customer);

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid Token");
        }
    }

    @PostMapping("/register")
    public ResponseEntity<Object> addServiceManager(@Valid @RequestBody CustomerRegisterDTO customerRegisterDTO) {
        try {
            Customer registeredCustomer = customerService.saveCustomer(customerRegisterDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(registeredCustomer);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Exception occured");
        }
    }

    @PutMapping("/update/{id}")
    @PreAuthorize("hasAuthority('Customer')")
    public Object updateCustomer(@PathVariable(required = false) Integer id, @Valid @RequestBody CustomerUpdateDTO customerUpdateDTO) {
        try {
            Customer updatedServiceManager = customerService.updateCustomer(id, customerUpdateDTO);
            return ResponseEntity.ok(updatedServiceManager);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Customer with ID " + id + " not found.");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Exception occured");
        }
    }

    @DeleteMapping("/delete/{id}")
    @PreAuthorize("hasAuthority('SuperAdmin')")
    public ResponseEntity<Object> deleteCustomer(@PathVariable int id) {
        try {
            customerService.deleteCustomer(id);
            return ResponseEntity.ok("Customer deleted successfully.");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Customer with ID " + id + " not found.");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Exception occured");
        }
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAuthority('ServiceManager')")
    public ResponseEntity<Object> getCustomer(@PathVariable int id) {
        try {
            Customer customer = customerService.getCustomer(id);
            return ResponseEntity.ok().body(customer);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Customer with ID " + id + " not found.");
        }
    }

    @GetMapping("/")
    @PreAuthorize("hasAuthority('SuperAdmin')")
    public ResponseEntity<Object> getCustomers() {
        try {
            customerService.getAllCustomers();
            return ResponseEntity.ok(customerService.getAllCustomers());
        }
        catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Exception occured");
        }
    }

    @PutMapping("/updatepw/{id}")
    @PreAuthorize("hasAuthority('Customer')")
    public ResponseEntity<Object> updateSMPassword(@PathVariable int id, @Valid @RequestBody CusPwUpdDTO cusPwUpdDTO) {
        try {
            Customer updatedCusPassword = customerService.updateCusPassword(id, cusPwUpdDTO);
            return ResponseEntity.ok(updatedCusPassword);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("failure");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Exception occured");
        }
    }

}
