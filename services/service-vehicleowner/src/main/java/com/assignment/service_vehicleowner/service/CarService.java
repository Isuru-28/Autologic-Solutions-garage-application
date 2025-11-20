package com.assignment.service_vehicleowner.service;

import com.assignment.service_vehicleowner.model.Car;

import java.util.List;

public interface CarService {

    Car addCar(Car car);

    Car updateCar(long id, Car updatedCar);

    void deleteCar(long id);

    Car getCarById(long id);

    List<Car> getAllCars();

    List<Car> getCarsByCustomer(int customerId);

    void deleteCarsByCustomerId(int customerId);

}
