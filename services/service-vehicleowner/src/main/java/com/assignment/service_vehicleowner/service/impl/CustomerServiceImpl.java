package com.assignment.service_vehicleowner.service.impl;

import com.assignment.service_vehicleowner.dto.CusPwUpdDTO;
import com.assignment.service_vehicleowner.dto.CustomerRegisterDTO;
import com.assignment.service_vehicleowner.dto.CustomerUpdateDTO;
import com.assignment.service_vehicleowner.model.Customer;
import com.assignment.service_vehicleowner.repository.CarRepository;
import com.assignment.service_vehicleowner.repository.CustomerRepository;
import com.assignment.service_vehicleowner.service.CustomerService;
import com.assignment.service_vehicleowner.validation.Validations;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CustomerServiceImpl implements CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @Autowired
    private Validations validations;

    @Autowired
    private CarRepository carRepository;


    @Override
    public Customer getCusByEmail(String email) {
        return customerRepository.findByEmail(email);
    }

    @Override
    public Customer saveCustomer(CustomerRegisterDTO customerRegisterDTO) {
        validations.validateCusEmail(customerRegisterDTO.getEmail());

        String phone = String.valueOf(customerRegisterDTO.getPhone());
        validations.validatePhoneNumber(phone);

        validations.validatePassword(customerRegisterDTO.getPassword());

        Customer customer = new Customer();
        customer.setName(customerRegisterDTO.getName());
        customer.setDob(customerRegisterDTO.getDob());
        customer.setPhone(customerRegisterDTO.getPhone());
        customer.setEmail(customerRegisterDTO.getEmail());
        String encodedPassword = passwordEncoder.encode(customerRegisterDTO.getPassword());
        customer.setPassword(encodedPassword);
        customer.setRole("Customer");
        return customerRepository.save(customer);
    }

    @Override
    public Customer updateCustomer(int id, CustomerUpdateDTO customerUpdateDTO) {
        if (!customerRepository.existsById(id)) {
            throw new IllegalArgumentException("Customer with ID " + id + " does not exist");
        }

        Customer customer = customerRepository.findById(id).orElseThrow();
        customer.setName(customerUpdateDTO.getName());
        customer.setDob(customerUpdateDTO.getDob());
        customer.setPhone(customerUpdateDTO.getPhone());

        return customerRepository.save(customer);
    }

    @Override
    public void deleteCustomer(int id) {
        if (!customerRepository.existsById(id)) {
            throw new IllegalArgumentException("Customer with ID " + id + " not found.");
        }
        try {
            carRepository.deleteByCustomerId(id);
            customerRepository.deleteById(id);

        } catch (Exception e) {
            throw new IllegalStateException("Failed to delete customer, as associated cars could not be deleted.");
        }
    }

    @Override
    public Customer getCustomer(int id) {
        if (!customerRepository.existsById(id)) {
            throw new IllegalArgumentException("Customer with ID " + id + " not found.");
        }
        return customerRepository.findById(id).orElseThrow();
    }

    @Override
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    @Override
    public Customer updateCusPassword(int id, CusPwUpdDTO cusPwUpdDTO) {
        if (!customerRepository.existsById(id)) {
            throw new IllegalArgumentException("Customer with ID " + id + " does not exist");
        }
        Customer customer = customerRepository.findById(id).orElseThrow();

        if (!passwordEncoder.matches(cusPwUpdDTO.getOldpassword(), customer.getPassword())) {
            throw new IllegalArgumentException("Old password is incorrect");
        }

        String encodedPassword = passwordEncoder.encode(cusPwUpdDTO.getNewpassword());
        customer.setPassword(encodedPassword);

        return customerRepository.save(customer);
    }
}
