package com.assignment.service_garageowner.service;

import com.assignment.service_garageowner.dto.SMAddDTO;
import com.assignment.service_garageowner.dto.SMPwUpdDTO;
import com.assignment.service_garageowner.dto.SMUpdateDTO;
import com.assignment.service_garageowner.model.ServiceManager;

import java.util.List;

public interface ServiceManagerService {

    ServiceManager getSMByEmail(String email);

    ServiceManager saveServiceManager(SMAddDTO smAddDTO);

    ServiceManager updateServiceManager(int id, SMUpdateDTO smUpdateDTO);

    void deleteServiceManager(int id);

    List<ServiceManager> getAllServiceManagers();

    ServiceManager updateSMPassword(int id, SMPwUpdDTO SMPwUpdDTO);
}
