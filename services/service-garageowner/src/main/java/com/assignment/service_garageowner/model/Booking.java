package com.assignment.service_garageowner.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
@Entity
@Table(name = "booking")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private int carId;
    private int customerId;
    private String date;
    private int time;
    private String description;
    private String status;

}
