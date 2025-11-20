package com.assignment.service_vehicleowner.service.impl;

import com.assignment.service_vehicleowner.model.Car;
import com.assignment.service_vehicleowner.repository.CarRepository;
import com.assignment.service_vehicleowner.service.CarService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CarServiceImpl implements CarService {

    @Autowired
    private CarRepository carRepository;

    @Override
    public Car addCar(Car car) {
        return carRepository.save(car);
    }

    @Override
    public Car updateCar(long id, Car updatedCar) {
        if (!carRepository.existsById(id)) {
            throw new IllegalArgumentException("Car with ID " + id + " does not exist");
        }
        Car car = carRepository.findById(id).orElseThrow(() -> new RuntimeException("Car not found"));
        car.setLicensePlate(updatedCar.getLicensePlate());
        car.setMake(updatedCar.getMake());
        car.setModel(updatedCar.getModel());
        car.setManYear(updatedCar.getManYear());
        car.setChassisNo(updatedCar.getChassisNo());
        car.setEngineNo(updatedCar.getEngineNo());
        return carRepository.save(car);
    }

    @Override
    public void deleteCar(long id) {
        if (!carRepository.existsById(id)) {
            throw new IllegalArgumentException("Car with ID " + id + " does not exist");
        }
        carRepository.deleteById(id);
    }

    @Override
    public Car getCarById(long id) {
        return carRepository.findById(id).orElseThrow(() -> new RuntimeException("Car not found"));
    }

    @Override
    public List<Car> getAllCars() {
        return carRepository.findAll();
    }

    @Override
    public List<Car> getCarsByCustomer(int customerId) {
        return carRepository.findByCustomerId(customerId);
    }

    @Override
    public void deleteCarsByCustomerId(int customerId) {
        carRepository.deleteByCustomerId(customerId);
    }

}
