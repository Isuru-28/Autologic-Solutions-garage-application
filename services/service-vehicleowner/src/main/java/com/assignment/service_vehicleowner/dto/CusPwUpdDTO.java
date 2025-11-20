package com.assignment.service_vehicleowner.dto;

import jakarta.validation.constraints.NotEmpty;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class CusPwUpdDTO {

    @NotEmpty
    private String oldpassword;

    @NotEmpty
    private String newpassword;
}
