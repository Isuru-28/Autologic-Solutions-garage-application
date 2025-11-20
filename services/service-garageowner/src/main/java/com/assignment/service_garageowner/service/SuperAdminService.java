package com.assignment.service_garageowner.service;

import com.assignment.service_garageowner.dto.SARegisterDTO;
import com.assignment.service_garageowner.model.SuperAdmin;

public interface SuperAdminService {

    SuperAdmin getSAByEmail(String email);

    SuperAdmin saveSuperAdmin(SARegisterDTO saRegisterDTO);
}
