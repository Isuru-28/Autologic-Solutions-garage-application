package com.assignment.service_garageowner.dto;

import jakarta.validation.constraints.NotEmpty;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class SMPwUpdDTO {

    @NotEmpty
    private String oldpassword;

    @NotEmpty
    private String newpassword;

}
