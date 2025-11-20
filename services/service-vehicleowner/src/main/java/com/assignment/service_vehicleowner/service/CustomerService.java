package com.assignment.service_vehicleowner.service;

import com.assignment.service_vehicleowner.dto.CusPwUpdDTO;
import com.assignment.service_vehicleowner.dto.CustomerRegisterDTO;
import com.assignment.service_vehicleowner.dto.CustomerUpdateDTO;
import com.assignment.service_vehicleowner.model.Customer;

import java.util.List;

public interface CustomerService {

    Customer saveCustomer(CustomerRegisterDTO customerRegisterDTO);

    Customer updateCustomer(int id, CustomerUpdateDTO customerUpdateDTO);

    void deleteCustomer(int id);

    Customer getCustomer(int id);

    List<Customer> getAllCustomers();

    Customer updateCusPassword(int id, CusPwUpdDTO cusPwUpdDTO);

    Customer getCusByEmail(String email);

}
