package com.assignment.service_garageowner.rpc;

import com.assignment.service_garageowner.grpc.*;
import com.assignment.service_garageowner.model.TimeSlot;
import com.assignment.service_garageowner.service.TimeSlotService;
import io.grpc.Status;
import io.grpc.stub.StreamObserver;
import net.devh.boot.grpc.server.service.GrpcService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.access.prepost.PreAuthorize;

import java.util.List;

@GrpcService
public class TimeSlotGrpcService extends TimeSlotServiceGrpc.TimeSlotServiceImplBase {

    @Autowired
    private TimeSlotService timeSlotService;

    @Override
    @PreAuthorize("hasAuthority('ServiceManager')")
    public void addTimeSlot(AddTimeSlotRequest request, StreamObserver<AddTimeSlotResponse> responseObserver) {
        try {
            TimeSlot timeSlot = new TimeSlot();
            timeSlot.setDate(request.getDate());
            timeSlot.setTime(request.getTime());
            timeSlot.setCarCount(request.getCarCount());

            timeSlot = timeSlotService.addTimeSlot(timeSlot);

            AddTimeSlotResponse response = AddTimeSlotResponse.newBuilder()
                    .setTimeSlot(com.assignment.service_garageowner.grpc.TimeSlot.newBuilder()
                            .setId(timeSlot.getId())
                            .setDate(timeSlot.getDate())
                            .setTime(timeSlot.getTime())
                            .setCarCount(timeSlot.getCarCount())
                            .build())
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
    @PreAuthorize("hasAuthority('ServiceManager')")
    public void deleteTimeSlot(DeleteTimeSlotRequest request, StreamObserver<DeleteTimeSlotResponse> responseObserver) {
        try {
            timeSlotService.deleteTimeSlot(request.getId());
            DeleteTimeSlotResponse response = DeleteTimeSlotResponse.newBuilder()
                    .setMessage("TimeSlot deleted successfully")
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();
        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

    @Override
    @PreAuthorize("hasAuthority('ServiceManager')")
    public void getAllTimeSlots(GetAllTimeSlotsRequest request, StreamObserver<GetAllTimeSlotsResponse> responseObserver) {
        try {
            int pageNumber = request.getPageNumber() > 0 ? request.getPageNumber() : 1;
            int pageSize = request.getPageSize() > 0 ? request.getPageSize() : 5;

            List<TimeSlot> timeSlots = timeSlotService.getAllTimeSlots(pageNumber, pageSize);
            int totalRecords = timeSlotService.getTotalTimeSlots();
            int totalPages = (int) Math.ceil((double) totalRecords / pageSize);

            GetAllTimeSlotsResponse.Builder responseBuilder = GetAllTimeSlotsResponse.newBuilder()
                    .setTotalPages(totalPages)
                    .setCurrentPage(pageNumber)
                    .setTotalItems(totalRecords);

            for (TimeSlot slot : timeSlots) {
                com.assignment.service_garageowner.grpc.TimeSlot grpcTimeSlot = com.assignment.service_garageowner.grpc.TimeSlot.newBuilder()
                        .setId(slot.getId())
                        .setDate(slot.getDate())
                        .setTime(slot.getTime())
                        .setCarCount(slot.getCarCount())
                        .build();
                responseBuilder.addTimeSlots(grpcTimeSlot);
            }

            responseObserver.onNext(responseBuilder.build());
            responseObserver.onCompleted();
        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

    @Override
    @PreAuthorize("hasAuthority('Customer')")
    public void getTimeSlotByTime(GetTimeSlotByTimeRequest request, StreamObserver<GetTimeSlotByTimeResponse> responseObserver) {
        try {
            TimeSlot timeSlot = timeSlotService.getTimeSlot(request.getDate(), request.getTime());

            if (timeSlot == null) {
                responseObserver.onError(
                        Status.NOT_FOUND.withDescription("TimeSlot not found for date: " + request.getDate() + " and time: " + request.getTime()).asRuntimeException()
                );
                return;
            }

            GetTimeSlotByTimeResponse response = GetTimeSlotByTimeResponse.newBuilder()
                    .setTimeSlot(com.assignment.service_garageowner.grpc.TimeSlot.newBuilder()
                            .setId(timeSlot.getId())
                            .setDate(timeSlot.getDate())
                            .setTime(timeSlot.getTime())
                            .setCarCount(timeSlot.getCarCount())
                            .build())
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();
        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

    @Override
    @PreAuthorize("hasAuthority('ServiceManager')")
    public void getTimeSlotByDate(GetTimeSlotByDateRequest request, StreamObserver<GetTimeSlotByDateResponse> responseObserver) {
        try {
            List<TimeSlot> timeSlots = timeSlotService.getTimeSlotByDate(request.getDate());

            if (timeSlots == null || timeSlots.isEmpty()) {
                responseObserver.onError(
                        Status.NOT_FOUND.withDescription("No TimeSlots found for date: " + request.getDate()).asRuntimeException()
                );
                return;
            }

            GetTimeSlotByDateResponse.Builder responseBuilder = GetTimeSlotByDateResponse.newBuilder();

            for (TimeSlot timeSlot : timeSlots) {
                responseBuilder.addTimeSlots(
                        com.assignment.service_garageowner.grpc.TimeSlot.newBuilder()
                                .setId(timeSlot.getId())
                                .setDate(timeSlot.getDate())
                                .setTime(timeSlot.getTime())
                                .setCarCount(timeSlot.getCarCount())
                                .build()
                );
            }

            responseObserver.onNext(responseBuilder.build());
            responseObserver.onCompleted();
        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

    @Override
    @PreAuthorize("hasAuthority('Customer')")
    public void decrementCarCount(DecrementCarCountRequest request, StreamObserver<DecrementCarCountResponse> responseObserver) {
        try {
            timeSlotService.decrementCarCount(request.getDate(), request.getTime());

            DecrementCarCountResponse response = DecrementCarCountResponse.newBuilder()
                    .setMessage("Car count decremented successfully")
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();
        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

    @Override
    @PreAuthorize("hasAuthority('Customer')")
    public void incrementCarCount(IncrementCarCountRequest request, StreamObserver<IncrementCarCountResponse> responseObserver) {
        try {
            timeSlotService.incrementCarCount(request.getDate(), request.getTime());

            IncrementCarCountResponse response = IncrementCarCountResponse.newBuilder()
                    .setMessage("Car count incremented successfully")
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();
        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

    @Override
    @PreAuthorize("hasAuthority('ServiceManager')")
    public void getPageTimeSlotByDate(GetPageTimeSlotByDateRequest request, StreamObserver<GetPageTimeSlotByDateResponse> responseObserver) {
        try {
            int pageNumber = request.getPageNumber() > 0 ? request.getPageNumber() : 1;
            int pageSize = request.getPageSize() > 0 ? request.getPageSize() : 5;

            List<TimeSlot> timeSlots = timeSlotService.getPageTimeslotByDate(request.getDate(), pageNumber, pageSize);
            int totalRecords = timeSlotService.getTotalTimeSlotsByDate(request.getDate());
            int totalPages = (int) Math.ceil((double) totalRecords / pageSize);

            GetPageTimeSlotByDateResponse.Builder responseBuilder = GetPageTimeSlotByDateResponse.newBuilder()
                    .setTotalPages(totalPages)
                    .setCurrentPage(pageNumber)
                    .setTotalItems(totalRecords);

            for (TimeSlot slot : timeSlots) {
                com.assignment.service_garageowner.grpc.TimeSlot grpcTimeSlot = com.assignment.service_garageowner.grpc.TimeSlot.newBuilder()
                        .setId(slot.getId())
                        .setDate(slot.getDate())
                        .setTime(slot.getTime())
                        .setCarCount(slot.getCarCount())
                        .build();
                responseBuilder.addTimeSlots(grpcTimeSlot);
            }

            responseObserver.onNext(responseBuilder.build());
            responseObserver.onCompleted();
        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

}
