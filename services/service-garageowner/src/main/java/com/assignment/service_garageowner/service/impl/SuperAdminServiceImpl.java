package com.assignment.service_garageowner.service.impl;

import com.assignment.service_garageowner.dto.SARegisterDTO;
import com.assignment.service_garageowner.model.SuperAdmin;
import com.assignment.service_garageowner.repository.SuperAdminRepository;
import com.assignment.service_garageowner.service.SuperAdminService;
import com.assignment.service_garageowner.validation.Validations;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class SuperAdminServiceImpl implements SuperAdminService {

    @Autowired
    private SuperAdminRepository superAdminRepository;

    @Autowired
    private Validations validations;

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @Override
    public SuperAdmin getSAByEmail(String email) {
        return superAdminRepository.findByEmail(email);
    }

    @Override
    public SuperAdmin saveSuperAdmin(SARegisterDTO saRegisterDTO) {
        validations.validateSAEmail(saRegisterDTO.getEmail());
        validations.validatePassword(saRegisterDTO.getPassword());

        SuperAdmin superAdmin = new SuperAdmin();
        superAdmin.setEmail(saRegisterDTO.getEmail());
        superAdmin.setPassword(passwordEncoder.encode(saRegisterDTO.getPassword()));
        superAdmin.setRole("SuperAdmin");

        return superAdminRepository.save(superAdmin);
    }
}
