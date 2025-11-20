package com.assignment.service_garageowner.model;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
@Entity
@Table(name = "admin")
public class ServiceManager {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;
    private String dob;
    private String phone;
    @Column(unique = true)
    private String email;
    private String password;
    private String role;

}
