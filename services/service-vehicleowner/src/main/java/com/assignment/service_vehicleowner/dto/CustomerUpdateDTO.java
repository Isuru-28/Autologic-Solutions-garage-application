package com.assignment.service_vehicleowner.dto;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class CustomerUpdateDTO {

    @NotEmpty
    private String name;

    @NotNull
    private String dob;

    @NotNull
    private String phone;

}
