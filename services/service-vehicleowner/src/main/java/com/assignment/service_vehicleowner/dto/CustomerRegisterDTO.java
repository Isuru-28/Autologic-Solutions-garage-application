package com.assignment.service_vehicleowner.dto;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import javax.annotation.Nullable;

@Setter
@Getter
public class CustomerRegisterDTO {

    @NotEmpty
    private String name;

    @NotNull
    private String dob;

    @NotNull
    private String phone;

    @NotEmpty
    private String email;

    @NotEmpty
    private String password;

    @Nullable
    private String role = "Customer";

}
