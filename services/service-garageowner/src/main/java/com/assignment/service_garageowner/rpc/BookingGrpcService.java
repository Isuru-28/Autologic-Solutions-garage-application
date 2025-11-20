package com.assignment.service_garageowner.rpc;


import com.assignment.service_garageowner.grpc.*;
import com.assignment.service_garageowner.model.Booking;
import com.assignment.service_garageowner.service.BookingService;
import io.grpc.Status;
import io.grpc.stub.StreamObserver;
import net.devh.boot.grpc.server.service.GrpcService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.access.prepost.PreAuthorize;

import java.util.List;
import java.util.Optional;

@GrpcService
public class BookingGrpcService extends BookingServiceGrpc.BookingServiceImplBase {

    @Autowired
    private BookingService bookingService;

    @PreAuthorize("hasAuthority('Customer')")
    @Override
    public void addBooking(AddBookingRequest request, StreamObserver<AddBookingResponse> responseObserver) {
        try {
            Booking booking = new Booking();
            booking.setCarId(request.getCarId());
            booking.setCustomerId(request.getCustomerId());
            booking.setDate(request.getDate());
            booking.setTime(request.getTime());
            booking.setDescription(request.getDescription());
            booking.setStatus("Pending");

            booking = bookingService.addBooking(booking);

            AddBookingResponse response = AddBookingResponse.newBuilder()
                    .setBooking(com.assignment.service_garageowner.grpc.Booking.newBuilder()
                            .setId(booking.getId())
                            .setCarId(booking.getCarId())
                            .setCustomerId(booking.getCustomerId())
                            .setDate(booking.getDate())
                            .setTime(booking.getTime())
                            .setDescription(booking.getDescription())
                            .setStatus(booking.getStatus())
                            .build())
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();
        } catch (AccessDeniedException ex) {
            responseObserver.onError(Status.PERMISSION_DENIED.withDescription("Access Denied: " + ex.getMessage()).asRuntimeException());
        } catch (IllegalArgumentException ex) {
            responseObserver.onError(Status.NOT_FOUND.withDescription("TimeSlot Error: " + ex.getMessage()).asRuntimeException());
        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

    @PreAuthorize("hasAuthority('Customer')")
    @Override
    public void updateBooking(UpdateBookingRequest request, StreamObserver<UpdateBookingResponse> responseObserver) {
        try {
            Optional<Booking> existingBooking = bookingService.getBookingById(request.getId());
            if (existingBooking.isEmpty()) {
                responseObserver.onError(Status.NOT_FOUND.withDescription("Booking not found").asRuntimeException());
                return;
            }

            Booking booking = new Booking();
            booking.setCarId(request.getCarId());
            booking.setCustomerId(request.getCustomerId());
            booking.setDate(request.getDate());
            booking.setTime(request.getTime());
            booking.setDescription(request.getDescription());
            booking.setStatus(request.getStatus());

            booking = bookingService.updateBooking(request.getId(), booking);

            UpdateBookingResponse response = UpdateBookingResponse.newBuilder()
                    .setBooking(com.assignment.service_garageowner.grpc.Booking.newBuilder()
                            .setId(booking.getId())
                            .setCarId(booking.getCarId())
                            .setCustomerId(booking.getCustomerId())
                            .setDate(booking.getDate())
                            .setTime(booking.getTime())
                            .setDescription(booking.getDescription())
                            .setStatus(booking.getStatus())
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

    @PreAuthorize("hasAuthority('ServiceManager') || hasAuthority('Customer')")
    @Override
    public void deleteBooking(DeleteBookingRequest request, StreamObserver<DeleteBookingResponse> responseObserver) {
        try {
            Optional<Booking> existingBooking = bookingService.getBookingById(request.getId());
            if (existingBooking.isEmpty()) {
                responseObserver.onError(Status.NOT_FOUND.withDescription("Booking not found").asRuntimeException());
                return;
            }

            bookingService.deleteBooking(request.getId());

            DeleteBookingResponse response = DeleteBookingResponse.newBuilder()
                    .setMessage("Booking deleted successfully")
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();
        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

    @PreAuthorize("hasAuthority('ServiceManager')")
    @Override
    public void cancelBooking(CancelBookingRequest request, StreamObserver<CancelBookingResponse> responseObserver) {
        try {
            Optional<Booking> existingBooking = bookingService.getBookingById(request.getId());
            if (existingBooking.isEmpty()) {
                responseObserver.onError(Status.NOT_FOUND.withDescription("Booking not found").asRuntimeException());
                return;
            }

            bookingService.cancelBooking(request.getId(), request.getEmail());

            CancelBookingResponse response = CancelBookingResponse.newBuilder()
                    .setMessage("Booking cancelled")
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();
        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

    @PreAuthorize("hasAuthority('ServiceManager')")
    @Override
    public void cancelBookingWE(CancelBookingWERequest request, StreamObserver<CancelBookingWEResponse> responseObserver) {
        try {
            Optional<Booking> existingBooking = bookingService.getBookingById(request.getId());
            if (existingBooking.isEmpty()) {
                responseObserver.onError(Status.NOT_FOUND.withDescription("Booking not found").asRuntimeException());
                return;
            }

            bookingService.cancelBookingWE(request.getId());

            CancelBookingWEResponse response = CancelBookingWEResponse.newBuilder()
                    .setMessage("Booking cancelled")
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();
        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

    @PreAuthorize("hasAuthority('ServiceManager')")
    @Override
    public void confirmBooking(ConfirmBookingRequest request, StreamObserver<ConfirmBookingResponse> responseObserver) {
        try {
            Optional<Booking> existingBooking = bookingService.getBookingById(request.getId());
            if (existingBooking.isEmpty()) {
                responseObserver.onError(Status.NOT_FOUND.withDescription("Booking not found").asRuntimeException());
                return;
            }

            bookingService.confirmBooking(request.getId(), request.getEmail());

            ConfirmBookingResponse response = ConfirmBookingResponse.newBuilder()
                    .setMessage("Booking confirmed")
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();
        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

    @PreAuthorize("hasAuthority('Customer')")
    @Override
    public void getBookingById(GetBookingByIdRequest request, StreamObserver<GetBookingByIdResponse> responseObserver) {
        try {
            Optional<Booking> bookingOptional = bookingService.getBookingById(request.getId());

            if (bookingOptional.isEmpty()) {
                responseObserver.onError(Status.NOT_FOUND.withDescription("Booking not found").asRuntimeException());
                return;
            }

            Booking booking = bookingOptional.get();
            GetBookingByIdResponse response = GetBookingByIdResponse.newBuilder()
                    .setBooking(com.assignment.service_garageowner.grpc.Booking.newBuilder()
                            .setId(booking.getId())
                            .setCarId(booking.getCarId())
                            .setCustomerId(booking.getCustomerId())
                            .setDate(booking.getDate())
                            .setTime(booking.getTime())
                            .setDescription(booking.getDescription())
                            .setStatus(booking.getStatus())
                            .build())
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();
        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

    @PreAuthorize("hasAuthority('ServiceManager')")
    @Override
    public void getAllBookings(GetAllBookingsRequest request, StreamObserver<GetAllBookingsResponse> responseObserver) {
        try {
            int pageNumber = request.getPageNumber() > 0 ? request.getPageNumber() : 1;
            int pageSize = request.getPageSize() > 0 ? request.getPageSize() : 5;

            List<Booking> bookings = bookingService.getAllBookings(pageNumber, pageSize);
            int totalRecords = bookingService.getTotalBookings();
            int totalPages = (int) Math.ceil((double) totalRecords / pageSize);

            GetAllBookingsResponse.Builder responseBuilder = GetAllBookingsResponse.newBuilder()
                    .setTotalPages(totalPages)
                    .setCurrentPage(pageNumber)
                    .setTotalItems(totalRecords);

            for (Booking booking : bookings) {
                com.assignment.service_garageowner.grpc.Booking grpcBooking = com.assignment.service_garageowner.grpc.Booking.newBuilder()
                        .setId(booking.getId())
                        .setCarId(booking.getCarId())
                        .setCustomerId(booking.getCustomerId())
                        .setDate(booking.getDate())
                        .setTime(booking.getTime())
                        .setDescription(booking.getDescription())
                        .setStatus(booking.getStatus())
                        .build();
                responseBuilder.addBookings(grpcBooking);
            }

            responseObserver.onNext(responseBuilder.build());
            responseObserver.onCompleted();
        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

    @PreAuthorize("hasAuthority('Customer')")
    @Override
    public void getBookingsByCustomerId(GetBookingsByCustomerIdRequest request, StreamObserver<GetBookingsByCustomerIdResponse> responseObserver) {
        try {
            List<Booking> bookings = bookingService.getBookingsByUserId(request.getCustomerId());

            GetBookingsByCustomerIdResponse.Builder responseBuilder = GetBookingsByCustomerIdResponse.newBuilder();
            for (Booking booking : bookings) {
                responseBuilder.addBookings(com.assignment.service_garageowner.grpc.Booking.newBuilder()
                        .setId(booking.getId())
                        .setCarId(booking.getCarId())
                        .setCustomerId(booking.getCustomerId())
                        .setDate(booking.getDate())
                        .setTime(booking.getTime())
                        .setDescription(booking.getDescription())
                        .setStatus(booking.getStatus())
                        .build());
            }

            responseObserver.onNext(responseBuilder.build());
            responseObserver.onCompleted();

        } catch (AccessDeniedException ex) {
            responseObserver.onError(Status.PERMISSION_DENIED.withDescription("Access Denied: " + ex.getMessage()).asRuntimeException());
        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

    @PreAuthorize("hasAuthority('ServiceManager')")
    @Override
    public void getBookingByDate(GetBookingByDateRequest request, StreamObserver<GetBookingByDateResponse> responseObserver) {
        try {
            int pageNumber = request.getPageNumber() > 0 ? request.getPageNumber() : 1;
            int pageSize = request.getPageSize() > 0 ? request.getPageSize() : 5;

            List<Booking> bookings = bookingService.getBookingByDate(request.getDate(),pageNumber, pageSize);
            int totalRecords = bookingService.getTotalBookingsByDate(request.getDate());
            int totalPages = (int) Math.ceil((double) totalRecords / pageSize);

            GetBookingByDateResponse.Builder responseBuilder = GetBookingByDateResponse.newBuilder()
                    .setTotalPages(totalPages)
                    .setCurrentPage(pageNumber)
                    .setTotalItems(totalRecords);

            for (Booking booking : bookings) {
                responseBuilder.addBookings(com.assignment.service_garageowner.grpc.Booking.newBuilder()
                        .setId(booking.getId())
                        .setCarId(booking.getCarId())
                        .setCustomerId(booking.getCustomerId())
                        .setDate(booking.getDate())
                        .setTime(booking.getTime())
                        .setDescription(booking.getDescription())
                        .setStatus(booking.getStatus())
                        .build());
            }

            responseObserver.onNext(responseBuilder.build());
            responseObserver.onCompleted();

        } catch (AccessDeniedException ex) {
            responseObserver.onError(Status.PERMISSION_DENIED.withDescription("Access Denied: " + ex.getMessage()).asRuntimeException());
        } catch (Exception ex) {
            responseObserver.onError(Status.INTERNAL.withDescription("Internal Error: " + ex.getMessage()).asRuntimeException());
        }
    }

}
