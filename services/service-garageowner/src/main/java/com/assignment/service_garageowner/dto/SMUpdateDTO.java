package com.assignment.service_garageowner.dto;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class SMUpdateDTO {

    @NotEmpty
    private String name;

    @NotNull
    private String dob;

    @NotNull
    private String phone;

}
