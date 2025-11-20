package com.assignment.service_garageowner.service.impl;

import com.assignment.service_garageowner.dto.SMAddDTO;
import com.assignment.service_garageowner.dto.SMPwUpdDTO;
import com.assignment.service_garageowner.dto.SMUpdateDTO;
import com.assignment.service_garageowner.model.ServiceManager;
import com.assignment.service_garageowner.repository.ServiceManagerRepository;
import com.assignment.service_garageowner.service.ServiceManagerService;
import com.assignment.service_garageowner.validation.Validations;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ServiceManagerServiceImpl implements ServiceManagerService {

    @Autowired
    private ServiceManagerRepository serviceManagerRepository;

    @Autowired
    private Validations validations;

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @Override
    public ServiceManager getSMByEmail(String email) {
        return serviceManagerRepository.findByEmail(email);
    }

    @Override
    public ServiceManager saveServiceManager(SMAddDTO smAddDTO) {
        validations.validateSMEmail(smAddDTO.getEmail());

        String phone = String.valueOf(smAddDTO.getPhone());
        validations.validatePhoneNumber(phone);

        validations.validatePassword(smAddDTO.getPassword());

        ServiceManager serviceManager = new ServiceManager();
        serviceManager.setName(smAddDTO.getName());
        serviceManager.setDob(smAddDTO.getDob());
        serviceManager.setPhone(smAddDTO.getPhone());
        serviceManager.setEmail(smAddDTO.getEmail());
        serviceManager.setPassword(passwordEncoder.encode(smAddDTO.getPassword()));
        serviceManager.setRole("ServiceManager");

        return serviceManagerRepository.save(serviceManager);
    }

    @Override
    public ServiceManager updateServiceManager(int id, SMUpdateDTO smUpdateDTO) {
        if (!serviceManagerRepository.existsById(id)) {
            throw new IllegalArgumentException("Service manager with ID " + id + " does not exist");
        }

        ServiceManager serviceManager = serviceManagerRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Service manager with ID " + id + " does not exist"));

        serviceManager.setName(smUpdateDTO.getName());
        serviceManager.setDob(smUpdateDTO.getDob());
        serviceManager.setPhone(smUpdateDTO.getPhone());

        return serviceManagerRepository.save(serviceManager);
    }

    @Override
    public void deleteServiceManager(int id) {
        if (!serviceManagerRepository.existsById(id)) {
            throw new IllegalArgumentException("Service Manager with ID " + id + " not found.");
        }
        serviceManagerRepository.deleteById(id);
    }

    @Override
    public List<ServiceManager> getAllServiceManagers() {
        return serviceManagerRepository.findByRole("ServiceManager");
    }

    @Override
    public ServiceManager updateSMPassword(int id, SMPwUpdDTO smPwUpdDTO) {
        if (!serviceManagerRepository.existsById(id)) {
            throw new IllegalArgumentException("Service manager with ID " + id + " does not exist");
        }

        ServiceManager serviceManager = serviceManagerRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Service manager with ID " + id + " does not exist"));

        if (!passwordEncoder.matches(smPwUpdDTO.getOldpassword(), serviceManager.getPassword())) {
            throw new IllegalArgumentException("Old password is incorrect");
        }

        serviceManager.setPassword(passwordEncoder.encode(smPwUpdDTO.getNewpassword()));
        return serviceManagerRepository.save(serviceManager);
    }
}
