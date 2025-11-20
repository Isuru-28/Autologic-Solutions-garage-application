package com.assignment.service_vehicleowner.rpc;

import com.assignment.service_vehicleowner.grpc.*;
import com.assignment.service_vehicleowner.model.Car;
import com.assignment.service_vehicleowner.model.Customer;
import com.assignment.service_vehicleowner.service.CarService;
import com.assignment.service_vehicleowner.service.CustomerService;
import io.grpc.Status;
import io.grpc.stub.StreamObserver;
import net.devh.boot.grpc.server.service.GrpcService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;

import java.util.List;

@GrpcService
public class CarGrpcService extends CarServiceGrpc.CarServiceImplBase {

    @Autowired
    private CarService carService;

    @Autowired
    private CustomerService customerService;

    @Override
    @PreAuthorize("hasAuthority('Customer')")
    public void addCar(AddCarRequest request, StreamObserver<AddCarResponse> responseObserver) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            Jwt jwt = (Jwt) authentication.getPrincipal();
            String id = jwt.getClaim("sub");

            Customer customer = customerService.getCusByEmail(id);
            if (customer == null) {
                responseObserver.onError(Status.NOT_FOUND.withDescription("Customer not found").asRuntimeException());
                return;
            }

            Car car = new Car();
            car.setLicensePlate(request.getLicensePlate());
            car.setMake(request.getMake());
            car.setModel(request.getModel());
            car.setManYear(request.getManYear());
            car.setChassisNo(request.getChassisNo());
            car.setEngineNo(request.getEngineNo());
            car.setImage(request.getImage());
            car.setCustomer(customer);

            car = carService.addCar(car);

            AddCarResponse response = AddCarResponse.newBuilder()
                    .setCar(com.assignment.service_vehicleowner.grpc.Car.newBuilder()
                            .setId(car.getId())
                            .setLicensePlate(car.getLicensePlate())
                            .setMake(car.getMake())
                            .setModel(car.getModel())
                            .setManYear(car.getManYear())
                            .setChassisNo(car.getChassisNo())
                            .setEngineNo(car.getEngineNo())
                            .setImage(car.getImage())
                            .build())
                    .setCustomerId(customer.getId())
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();

        } catch (AccessDeniedException ex) {
            ErrorResponse error = ErrorResponse.newBuilder()
                    .setCode("PERMISSION_DENIED")
                    .setMessage("Access Denied: " + ex.getMessage())
                    .build();

            AddCarResponse response = AddCarResponse.newBuilder()
                    .setError(error)
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();
        } catch (Exception ex) {
            ErrorResponse error = ErrorResponse.newBuilder()
                    .setCode("INTERNAL_ERROR")
                    .setMessage("Internal Error: " + ex.getMessage())
                    .build();

            AddCarResponse response = AddCarResponse.newBuilder()
                    .setError(error)
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();
        }
    }

    @Override
    @PreAuthorize("hasAuthority('Customer')")
    public void updateCar(UpdateCarRequest request, StreamObserver<UpdateCarResponse> responseObserver) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            Jwt jwt = (Jwt) authentication.getPrincipal();
            String id = jwt.getClaim("sub");

            Customer customer = customerService.getCusByEmail(id);
            if (customer == null) {
                responseObserver.onError(Status.NOT_FOUND.withDescription("Customer not found").asRuntimeException());
                return;
            }

            Car existingCar = carService.getCarById(request.getId());
            if (existingCar == null) {
                responseObserver.onError(Status.NOT_FOUND.withDescription("Car not found").asRuntimeException());
                return;
            }

            if (!(existingCar.getCustomer().getId() == (customer.getId()))) {
                responseObserver.onError(Status.PERMISSION_DENIED.withDescription("You do not have permission to update this car").asRuntimeException());
                return;
            }

            Car car = new Car();
            car.setLicensePlate(request.getLicensePlate());
            car.setMake(request.getMake());
            car.setModel(request.getModel());
            car.setManYear(request.getManYear());
            car.setChassisNo(request.getChassisNo());
            car.setEngineNo(request.getEngineNo());
            car.setImage(request.getImage());

            car = carService.updateCar(request.getId(), car);

            UpdateCarResponse response = UpdateCarResponse.newBuilder()
                    .setCar(com.assignment.service_vehicleowner.grpc.Car.newBuilder()
                            .setId(car.getId())
                            .setLicensePlate(car.getLicensePlate())
                            .setMake(car.getMake())
                            .setModel(car.getModel())
                            .setManYear(car.getManYear())
                            .setChassisNo(car.getChassisNo())
                            .setEngineNo(car.getEngineNo())
                            .setImage(car.getImage())
                            .build())
                    .setCustomerId(customer.getId())
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();

        } catch (AccessDeniedException ex) {
            responseObserver.onError(Status.PERMISSION_DENIED.withDescription("Access Denied: " + ex.getMessage()).asRuntimeException());
        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }


    @Override
    @PreAuthorize("hasAuthority('Customer')")
    public void deleteCar(DeleteCarRequest request, StreamObserver<DeleteCarResponse> responseObserver) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            Jwt jwt = (Jwt) authentication.getPrincipal();
            String id = jwt.getClaim("sub");

            Customer customer = customerService.getCusByEmail(id);
            if (customer == null) {
                responseObserver.onError(Status.NOT_FOUND.withDescription("Customer not found").asRuntimeException());
                return;
            }

            Car existingCar = carService.getCarById(request.getId());
            if (existingCar == null) {
                responseObserver.onError(Status.NOT_FOUND.withDescription("Car not found").asRuntimeException());
                return;
            }

            if (!(existingCar.getCustomer().getId() == (customer.getId()))) {
                responseObserver.onError(Status.PERMISSION_DENIED.withDescription("You do not have permission to delete this car").asRuntimeException());
                return;
            }

            carService.deleteCar(request.getId());
            DeleteCarResponse response = DeleteCarResponse.newBuilder()
                    .setMessage("Car deleted successfully")
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();

        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

    @Override
    @PreAuthorize("hasAuthority('Customer') || hasAuthority('ServiceManager')")
    public void getCarById(GetCarByIdRequest request, StreamObserver<GetCarByIdResponse> responseObserver) {
        try {
            Car car = carService.getCarById(request.getId());

            if (car == null) {
                responseObserver.onError(Status.NOT_FOUND.withDescription("Car not found").asRuntimeException());
                return;
            }

            int customerId = car.getCustomer().getId();

            GetCarByIdResponse response = GetCarByIdResponse.newBuilder()
                    .setCar(com.assignment.service_vehicleowner.grpc.Car.newBuilder()
                            .setId(car.getId())
                            .setLicensePlate(car.getLicensePlate())
                            .setMake(car.getMake())
                            .setModel(car.getModel())
                            .setManYear(car.getManYear())
                            .setChassisNo(car.getChassisNo())
                            .setEngineNo(car.getEngineNo())
                            .setImage(car.getImage())
                            .build())
                    .setCustomerId(customerId)
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();

        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

    @Override
    @PreAuthorize("hasAuthority('Customer')")
    public void getAllCars(GetAllCarsRequest request, StreamObserver<GetAllCarsResponse> responseObserver) {
        try {
            List<Car> cars = carService.getAllCars();

            GetAllCarsResponse.Builder responseBuilder = GetAllCarsResponse.newBuilder();
            for (Car car : cars) {
                int customerId = car.getCustomer().getId();
                CarWithCustomer carWithCustomer = CarWithCustomer.newBuilder()
                        .setCar(com.assignment.service_vehicleowner.grpc.Car.newBuilder()
                                .setId(car.getId())
                                .setLicensePlate(car.getLicensePlate())
                                .setMake(car.getMake())
                                .setModel(car.getModel())
                                .setManYear(car.getManYear())
                                .setChassisNo(car.getChassisNo())
                                .setEngineNo(car.getEngineNo())
                                .setImage(car.getImage())
                                .build())
                        .setCustomerId(customerId)
                        .build();

                responseBuilder.addCars(carWithCustomer);
            }


            responseObserver.onNext(responseBuilder.build());
            responseObserver.onCompleted();

        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

    @Override
    @PreAuthorize("hasAuthority('Customer')")
    public void getCarsByCustomer(GetCarsByCustomerRequest request, StreamObserver<GetCarsByCustomerResponse> responseObserver) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            Jwt jwt = (Jwt) authentication.getPrincipal();
            String id = jwt.getClaim("sub");

            Customer customer = customerService.getCusByEmail(id);
            if (customer == null) {
                responseObserver.onError(Status.NOT_FOUND.withDescription("Customer not found").asRuntimeException());
                return;
            }

            List<Car> cars = carService.getCarsByCustomer(customer.getId());

            GetCarsByCustomerResponse.Builder responseBuilder = GetCarsByCustomerResponse.newBuilder();
            for (Car car : cars) {
                CarWithCustomer carWithCustomer = CarWithCustomer.newBuilder()
                        .setCar(com.assignment.service_vehicleowner.grpc.Car.newBuilder()
                                .setId(car.getId())
                                .setLicensePlate(car.getLicensePlate())
                                .setMake(car.getMake())
                                .setModel(car.getModel())
                                .setManYear(car.getManYear())
                                .setChassisNo(car.getChassisNo())
                                .setEngineNo(car.getEngineNo())
                                .setImage(car.getImage())
                                .build())
                        .setCustomerId(customer.getId())
                        .build();

                responseBuilder.addCars(carWithCustomer);
            }

            responseObserver.onNext(responseBuilder.build());
            responseObserver.onCompleted();

        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

    @Override
    @PreAuthorize("hasAuthority('SuperAdmin')")
    public void deleteCarsByCustomer(DeleteCarsByCustomerRequest request, StreamObserver<DeleteCarsByCustomerResponse> responseObserver) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            Jwt jwt = (Jwt) authentication.getPrincipal();
            String email = jwt.getClaim("sub");

            Customer customer = customerService.getCusByEmail(email);
            if (customer == null) {
                responseObserver.onError(Status.NOT_FOUND.withDescription("Customer not found").asRuntimeException());
                return;
            }

            int customerId = customer.getId();
            List<Car> cars = carService.getCarsByCustomer(customerId);

            if (cars.isEmpty()) {
                responseObserver.onError(Status.NOT_FOUND.withDescription("No cars found for this customer").asRuntimeException());
                return;
            }

            for (Car car : cars) {
                carService.deleteCarsByCustomerId(customerId);
            }

            DeleteCarsByCustomerResponse response = DeleteCarsByCustomerResponse.newBuilder()
                    .setMessage("All cars for customer with ID " + customerId + " have been deleted successfully")
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();
        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }
}