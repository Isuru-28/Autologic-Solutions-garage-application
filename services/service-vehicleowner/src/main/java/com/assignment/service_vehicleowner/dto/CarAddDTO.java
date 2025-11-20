package com.assignment.service_vehicleowner.dto;

import jakarta.validation.constraints.NotEmpty;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class CarAddDTO {

    @NotEmpty
    private String licensePlate;

    @NotEmpty
    private String make;

    @NotEmpty
    private String model;

    @NotEmpty
    private String manYear;

    @NotEmpty
    private String chassisNo;

    @NotEmpty
    private String engineNo;
}
