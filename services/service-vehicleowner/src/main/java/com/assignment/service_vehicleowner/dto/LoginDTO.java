package com.assignment.service_vehicleowner.dto;

import jakarta.validation.constraints.NotEmpty;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class LoginDTO {

    @NotEmpty
    private String email;

    @NotEmpty
    private String password;

}
