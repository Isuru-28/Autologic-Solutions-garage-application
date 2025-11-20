package com.assignment.service_garageowner.dto;

import jakarta.validation.constraints.NotEmpty;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class SARegisterDTO {

    @NotEmpty
    private String email;

    @NotEmpty
    private String password;

    private String role;

}
